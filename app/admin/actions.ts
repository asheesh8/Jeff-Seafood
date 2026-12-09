'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { logIn, logOut, requireSignedIn } from '../lib/auth';
import { putFile, updateStore } from '../lib/store';
import { resolveMenus, validateMenuSections } from '../lib/menu-helpers';
import { CONTENT_GROUPS, DEFAULT_JOBS, DEFAULT_MENUS, type JobItem, type MenuItem } from '../lib/defaults';

export type ActionState = { ok?: string; error?: string; /** Set when a new item was created. */ id?: string };

// Vercel refuses requests over 4.5 MB. Photos are shrunk in the browser first,
// so in practice only a large PDF gets near this.
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
  'application/pdf': 'pdf',
};

/**
 * Re-renders the admin route so a saved change shows in the lists immediately,
 * and the public pages so the next visitor gets the new content.
 */
function refresh() {
  revalidatePath('/admin');
  revalidatePath('/');
  revalidatePath('/jobs');
  revalidatePath('/our-story');
  revalidatePath('/parties');
}

// --- sign in / out ----------------------------------------------------------

export async function signInAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const password = String(formData.get('password') ?? '');
  if (!password) return { error: 'Enter the password.' };

  const result = await logIn(password);
  if (result.ok) redirect('/admin');

  return {
    error:
      result.reason === 'unconfigured'
        ? 'No admin password is set on the server yet. See the setup notes in the handover document.'
        : 'That password is not right. Please check it and try again. (Capital letters matter.)',
  };
}

export async function signOutAction() {
  await logOut();
  redirect('/admin');
}

// --- uploads ----------------------------------------------------------------

/** Stores a file under a content-addressed key and returns the URL to link to. */
async function storeUpload(file: File, folder: string): Promise<string> {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error(
      `That file is ${(file.size / 1024 / 1024).toFixed(1)} MB, which is too big. The limit is 4 MB. For a PDF, try saving it again at a smaller size, or take a photo of the menu instead.`,
    );
  }

  const extension = EXTENSIONS[file.type];
  if (!extension) throw new Error('Use a JPG, PNG, WEBP, GIF, AVIF, or PDF file.');

  const bytes = await file.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hash = Array.from(new Uint8Array(digest).slice(0, 10))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');

  return putFile(`${folder}/${hash}.${extension}`, bytes, file.type);
}

function uploadedFile(formData: FormData, field: string): File | null {
  const value = formData.get(field);
  return value instanceof File && value.size > 0 ? value : null;
}

// --- page content -----------------------------------------------------------

export async function saveContentAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireSignedIn();

  const groupId = String(formData.get('group') ?? '');
  const group = CONTENT_GROUPS.find((candidate) => candidate.id === groupId);
  if (!group) return { error: 'Unknown section.' };

  const updates: Record<string, string> = {};

  try {
    for (const field of group.fields) {
      if (field.type === 'toggle') {
        updates[field.key] = formData.get(field.key) ? 'true' : 'false';
        continue;
      }

      if (field.type === 'image') {
        const file = uploadedFile(formData, `${field.key}__file`);
        if (field.altKey) updates[field.altKey] = String(formData.get(field.altKey) ?? '').trim();
        if (file) {
          updates[field.key] = await storeUpload(file, 'photos');
          continue;
        }
      }

      updates[field.key] = String(formData.get(field.key) ?? '').trim();
    }
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'That upload did not work.' };
  }

  const result = await updateStore((current) => ({
    ...current,
    content: { ...current.content, ...updates },
  }));
  if (!result.ok) return { error: result.error };

  refresh();
  return { ok: 'Saved! Your website now shows this.' };
}

export async function resetGroupAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireSignedIn();

  const groupId = String(formData.get('group') ?? '');
  const group = CONTENT_GROUPS.find((candidate) => candidate.id === groupId);
  if (!group) return { error: 'Unknown section.' };

  const result = await updateStore((current) => {
    // Dropping the saved keys lets the built-in defaults show through again.
    const content = { ...current.content };
    for (const field of group.fields) {
      delete content[field.key];
      if (field.altKey) delete content[field.altKey];
    }
    return { ...current, content };
  });
  if (!result.ok) return { error: result.error };

  refresh();
  return { ok: 'This section is back to its original wording.' };
}

// --- shared helpers ---------------------------------------------------------

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'item'
  );
}

function uniqueId(taken: string[], base: string): string {
  if (!taken.includes(base)) return base;
  for (let suffix = 2; suffix < 100; suffix += 1) {
    if (!taken.includes(`${base}-${suffix}`)) return `${base}-${suffix}`;
  }
  return `${base}-${Date.now()}`;
}

function nextOrder(items: { sortOrder: number }[]): number {
  return items.reduce((highest, item) => Math.max(highest, item.sortOrder), 0) + 1;
}

// --- menus ------------------------------------------------------------------


export async function saveMenuAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireSignedIn();
  const title = String(formData.get('title') ?? '').trim();
  const blurb = String(formData.get('blurb') ?? '').trim();
  const note = String(formData.get('note') ?? '').trim();
  const existingId = String(formData.get('id') ?? '').trim();
  if (!title || title.length > 120 || blurb.length > 500 || note.length > 2000) return { error: 'Check the menu name, description, and service notes.' };
  let sections;
  try {
    const raw = String(formData.get('sections') ?? '[]');
    if (raw.length > 250000) return { error: 'This menu is too large. Split it into smaller menus.' };
    sections = validateMenuSections(JSON.parse(raw));
  } catch (error) { return { error: error instanceof Error ? error.message : 'Check the menu sections and dishes.' }; }
  const status: MenuItem['status'] = formData.get('status') === 'draft' ? 'draft' : 'published';
  let found = true;
  const result = await updateStore(current => {
    const menus = resolveMenus(current.menus, current.menusInitialized);
    const fields = { title, blurb, note, sections, status };
    if (existingId) {
      found = menus.some(menu => menu.id === existingId);
      if (!found) return current;
      return { ...current, menusInitialized: true, menus: menus.map(menu => menu.id === existingId ? { ...menu, ...fields } : menu) };
    }
    return { ...current, menusInitialized: true, menus: [...menus, {
      id: uniqueId(menus.map(menu => menu.id), slugify(title)), sortOrder: nextOrder(menus),
      fileUrl: null, fileType: null, linkUrl: null, ...fields,
    }] };
  });
  if (!result.ok) return { error: result.error };
  if (!found) return { error: 'This menu no longer exists. Refresh the admin panel.' };
  refresh();
  return { ok: existingId ? `Saved! “${title}” is updated on your website.` : `Saved! “${title}” is now on your website.` };
}

export async function deleteMenuAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireSignedIn();
  const id = String(formData.get('id') ?? '');
  const result = await updateStore(current => ({
    ...current, menusInitialized: true,
    menus: resolveMenus(current.menus, current.menusInitialized).filter(menu => menu.id !== id),
  }));
  if (!result.ok) return { error: result.error };
  refresh();
  return { ok: 'Menu removed.' };
}

export async function moveMenuAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireSignedIn();
  const id = String(formData.get('id') ?? '');
  const step = formData.get('direction') === 'up' ? -1 : 1;
  const result = await updateStore(current => {
    const menus = resolveMenus(current.menus, current.menusInitialized);
    const index = menus.findIndex(menu => menu.id === id);
    const target = index + step;
    if (index < 0 || target < 0 || target >= menus.length) return current;
    [menus[index], menus[target]] = [menus[target], menus[index]];
    return { ...current, menusInitialized: true, menus: menus.map((menu, index) => ({ ...menu, sortOrder: index + 1 })) };
  });
  if (!result.ok) return { error: result.error };
  refresh();
  return { ok: 'Menu order updated.' };
}

export async function seedMenusAction(): Promise<ActionState> {
  await requireSignedIn();
  let already = false;
  const result = await updateStore(current => {
    if (current.menus.length) { already = true; return current; }
    return { ...current, menusInitialized: true, menus: structuredClone(DEFAULT_MENUS) };
  });
  if (!result.ok) return { error: result.error };
  if (already) return { error: 'Remove existing menus before restoring the imported menus.' };
  refresh();
  return { ok: 'The imported lunch, dinner, and dessert menus have been restored.' };
}

// --- jobs -------------------------------------------------------------------

export async function saveJobAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireSignedIn();

  const title = String(formData.get('title') ?? '').trim();
  if (!title) return { error: 'Give the position a title.' };

  const existingId = String(formData.get('id') ?? '').trim();
  const fields = {
    title,
    schedule: String(formData.get('schedule') ?? '').trim(),
    experience: String(formData.get('experience') ?? '').trim(),
    applyUrl: String(formData.get('apply_url') ?? '').trim(),
    status: (formData.get('status') === 'draft' ? 'draft' : 'published') as JobItem['status'],
    duties: String(formData.get('duties') ?? '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean),
  };

  const result = await updateStore((current) => {
    if (existingId) {
      const jobs = current.jobs.map((job) => (job.id === existingId ? { ...job, ...fields } : job));
      return { ...current, jobs, jobsInitialized: true };
    }

    const job: JobItem = {
      id: uniqueId(current.jobs.map((item) => item.id), slugify(title)),
      sortOrder: nextOrder(current.jobs),
      ...fields,
    };
    return { ...current, jobs: [...current.jobs, job], jobsInitialized: true };
  });
  if (!result.ok) return { error: result.error };

  refresh();
  return { ok: existingId ? `Saved! “${title}” is updated on your website.` : `Saved! “${title}” is now on your website.` };
}

export async function deleteJobAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireSignedIn();

  const id = String(formData.get('id') ?? '');
  const result = await updateStore((current) => ({
    ...current,
    jobs: current.jobs.filter((job) => job.id !== id),
    jobsInitialized: true,
  }));
  if (!result.ok) return { error: result.error };

  refresh();
  return { ok: 'Position removed.' };
}

export async function seedJobsAction(): Promise<ActionState> {
  await requireSignedIn();

  let already = false;
  const result = await updateStore((current) => {
    if (current.jobs.length > 0) {
      already = true;
      return current;
    }
    return { ...current, jobs: DEFAULT_JOBS.map((job) => ({ ...job, duties: [...job.duties] })), jobsInitialized: true };
  });
  if (!result.ok) return { error: result.error };
  if (already) return { error: 'You already have positions here.' };

  refresh();
  return { ok: 'The two current postings are now yours to edit.' };
}

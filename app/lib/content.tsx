import { readStore } from './store';
import { resolveMenus, publishedMenus } from './menu-helpers';
import {
  CONTENT_GROUPS,
  DEFAULT_CONTENT,
  DEFAULT_JOBS,
  type JobItem,
  type MenuItem,
} from './defaults';

export type Content = Record<string, string>;

/** Fields where a saved empty value means "hide it" rather than "use the original". */
const OPTIONAL_KEYS = new Set(
  CONTENT_GROUPS.flatMap((group) => group.fields.filter((field) => field.optional).map((field) => field.key)),
);

/**
 * Defaults with any saved overrides layered on top. A blank saved value falls
 * back to the default, so clearing a field in the admin restores the original
 * copy instead of leaving a hole in the page.
 */
export async function loadContent(): Promise<Content> {
  const { content } = await readStore();

  const merged = { ...DEFAULT_CONTENT };
  for (const [key, value] of Object.entries(content)) {
    // Toggles are meaningful when saved as "false"; empty text is not, and
    // falls back to the default so clearing a field restores the original copy.
    if (value !== '' || !(key in DEFAULT_CONTENT) || OPTIONAL_KEYS.has(key)) merged[key] = value;
  }
  return merged;
}

export async function loadMenus({ includeDrafts = false } = {}): Promise<MenuItem[]> {
  const { menus, menusInitialized } = await readStore();
  const sorted = resolveMenus(menus, menusInitialized);
  return includeDrafts ? sorted : publishedMenus(sorted);
}

export async function loadJobs({ includeDrafts = false } = {}): Promise<JobItem[]> {
  const { jobs, jobsInitialized } = await readStore();

  if (jobs.length === 0) return includeDrafts || jobsInitialized ? [] : DEFAULT_JOBS;

  const sorted = [...jobs].sort((a, b) => a.sortOrder - b.sortOrder);
  return includeDrafts ? sorted : sorted.filter((job) => job.status === 'published');
}

// --- shaping helpers used by the page templates -----------------------------

/** Splits a multi-line field into trimmed, non-empty lines. */
export function toLines(value: string | undefined): string[] {
  return (value ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Splits `"1979 | The story begins"` lines into label/detail pairs. */
export function toPairs(value: string | undefined): { lead: string; detail: string }[] {
  return toLines(value).map((line) => {
    const [lead, ...rest] = line.split('|');
    return { lead: lead.trim(), detail: rest.join('|').trim() };
  });
}

export function isOn(value: string | undefined): boolean {
  return value === 'true';
}

/** Renders a multi-line field as text separated by real line breaks. */
export function withBreaks(value: string | undefined): React.ReactNode[] {
  return toLines(value).flatMap((line, index) =>
    index === 0 ? [line] : [<br key={`br-${index}`} />, line],
  );
}

/** The one or two "days / times" pairs from Opening hours, skipping a blank second pair. */
export function openingHours(content: Content): { days: string; times: string }[] {
  return [
    { days: content['visit.hours_open_days'], times: content['visit.hours_open_times'] },
    { days: content['visit.hours_second_days'], times: content['visit.hours_second_times'] },
  ].filter(({ days, times }) => days && times);
}

export { telHref } from './phone';

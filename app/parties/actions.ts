'use server';

import { revalidatePath } from 'next/cache';
import { updateStore } from '../lib/store';
import { validatePartyInquiry } from '../lib/party-inquiries';
import { sealInquiry } from '../lib/inquiry-storage';

export type PartyFormState = { ok?: boolean; error?: string };

export async function submitPartyInquiry(_previous: PartyFormState, formData: FormData): Promise<PartyFormState> {
  if (formData.get('website')) return { error: 'Your inquiry could not be submitted. Please call the restaurant.' };
  const result = validatePartyInquiry(formData);
  if ('error' in result) return { error: result.error };
  let sealed;
  try {
    sealed = await sealInquiry({ ...result.value, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
  } catch {
    return { error: 'Online inquiries are unavailable right now. Please call (802) 524-6135 to plan your party.' };
  }

  let duplicate = false;
  const saved = await updateStore(current => {
    const inquiries = current.partyInquiries ?? [];
    const recent = inquiries.find(inquiry => inquiry.fingerprint === sealed.fingerprint && Date.now() - Date.parse(inquiry.createdAt) < 60_000);
    if (recent) { duplicate = true; return current; }
    return { ...current, partyInquiries: [sealed, ...inquiries] };
  });
  if (!saved.ok) return { error: 'Your inquiry could not be saved. Please call (802) 524-6135 to plan your party.' };
  if (duplicate) return { error: 'We received a recent inquiry from this email. Please wait a minute before sending another.' };
  revalidatePath('/admin');
  return { ok: true };
}

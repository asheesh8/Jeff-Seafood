import { getSecret, readStore, usingDemoPassword } from './store';
import type { PartyInquiry } from './party-inquiries';

// The existing content document can live in a public Blob store. Never put
// plaintext guest details in it. Only the authenticated admin decrypts them.
export type StoredPartyInquiry = { sealed: string; fingerprint: string; createdAt: string };

async function secretBytes(): Promise<Uint8Array> {
  const configured = await getSecret('PARTY_INQUIRY_SECRET');
  if (configured) return new TextEncoder().encode(configured);
  if (process.env.NODE_ENV === 'production') throw new Error('Party inquiry encryption is not configured.');
  const { readFile, mkdir, writeFile } = await import('node:fs/promises');
  const { join } = await import('node:path');
  const directory = join(process.cwd(), '.data');
  const path = join(directory, 'party-inquiry.key');
  await mkdir(directory, { recursive: true });
  try { return new Uint8Array(await readFile(path)); } catch {
    try { await writeFile(path, crypto.getRandomValues(new Uint8Array(32)), { flag: 'wx', mode: 0o600 }); } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    }
    return new Uint8Array(await readFile(path));
  }
}

async function key() {
  const bytes = await secretBytes();
  const digest = await crypto.subtle.digest('SHA-256', Uint8Array.from(bytes));
  return crypto.subtle.importKey('raw', digest, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

export async function sealInquiry(inquiry: PartyInquiry): Promise<StoredPartyInquiry> {
  if (process.env.NODE_ENV === 'production' && await usingDemoPassword()) throw new Error('Set a private admin password before accepting inquiries.');
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(), new TextEncoder().encode(JSON.stringify(inquiry)));
  const hmac = await crypto.subtle.importKey('raw', Uint8Array.from(await secretBytes()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const fingerprint = Buffer.from(await crypto.subtle.sign('HMAC', hmac, new TextEncoder().encode(inquiry.email.toLowerCase()))).toString('hex');
  return { sealed: Buffer.concat([iv, new Uint8Array(encrypted)]).toString('base64'), fingerprint, createdAt: inquiry.createdAt };
}

export async function loadPartyInquiries(): Promise<{ inquiries: PartyInquiry[]; unreadable: number }> {
  const { partyInquiries = [] } = await readStore();
  const inquiries: PartyInquiry[] = [];
  let unreadable = 0;
  if (!partyInquiries.length) return { inquiries, unreadable };
  for (const entry of partyInquiries) {
    try {
      const bytes = Buffer.from(entry.sealed, 'base64');
      const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.subarray(0, 12) }, await key(), bytes.subarray(12));
      inquiries.push(JSON.parse(new TextDecoder().decode(decrypted)) as PartyInquiry);
    } catch { unreadable += 1; }
  }
  return { inquiries, unreadable };
}

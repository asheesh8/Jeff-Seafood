/** Builds a dialable `tel:` link from however the phone number is written in /admin. */
export function telHref(content: Record<string, string>): string {
  const digits = (content['site.phone_display'] ?? '').replace(/[^0-9]/g, '');
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `tel:+${digits}`;
  return `tel:${digits}`;
}

export type PartyInquiry = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  message: string;
};

type InquiryDetails = Omit<PartyInquiry, 'id' | 'createdAt'>;

export function validatePartyInquiry(data: FormData, now = new Date()): { value: InquiryDetails } | { error: string } {
  const text = (key: string) => String(data.get(key) ?? '').trim();
  const value: InquiryDetails = { name: text('name'), email: text('email'), phone: text('phone'), date: text('date'), time: text('time'), guests: Number(text('guests')), occasion: text('occasion'), message: text('message') };
  if (!value.name || value.name.length > 120) return { error: 'Enter your name (up to 120 characters).' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email) || value.email.length > 254) return { error: 'Enter a valid email address.' };
  if (value.phone.length > 40 || value.phone.replace(/\D/g, '').length < 7) return { error: 'Enter a valid phone number.' };
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  const date = new Date(value.date + 'T12:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value.date) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value.date || value.date < today) return { error: 'Choose today or a future date for your party.' };
  if (value.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(value.time)) return { error: 'Enter a valid preferred time.' };
  if (!Number.isSafeInteger(value.guests) || value.guests < 1 || value.guests > 10000) return { error: 'Enter the estimated number of guests as a positive whole number.' };
  if (value.occasion.length > 160 || !value.message || value.message.length > 3000) return { error: 'Tell us about your event in up to 3,000 characters.' };
  return { value };
}

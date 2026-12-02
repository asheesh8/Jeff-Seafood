import type { PartyInquiry } from '../lib/party-inquiries';

export default function PartiesPanel({ inquiries, unreadable }: { inquiries: PartyInquiry[]; unreadable: number }) {
  return <><header><h2>Party inquiries</h2><p>Requests from the Events & Catering page. Contact the guest to arrange availability, space, and menus. A request is not a confirmed booking.</p></header>
    {unreadable > 0 ? <div className="admin-banner">{unreadable} inquiries could not be opened. Restore the original PARTY_INQUIRY_SECRET on the hosting project to read them.</div> : null}
    {inquiries.length === 0 ? <div className="admin-empty">No readable party inquiries yet.</div> : inquiries.map(inquiry => <article className="admin-card" key={inquiry.id}>
      <h3>{inquiry.occasion || 'Party inquiry'} · {inquiry.guests} guests</h3>
      <p><strong>{inquiry.date}{inquiry.time ? ` at ${inquiry.time}` : ''}</strong> · Requested date and time</p>
      <p>{inquiry.name}<br /><a href={`mailto:${inquiry.email}`}>{inquiry.email}</a><br /><a href={`tel:${inquiry.phone.replace(/[^+\d]/g, '')}`}>{inquiry.phone}</a></p>
      <p style={{ whiteSpace: 'pre-wrap' }}>{inquiry.message}</p>
      <p className="admin-help">Received {new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' }).format(new Date(inquiry.createdAt))}</p>
    </article>)}
  </>;
}

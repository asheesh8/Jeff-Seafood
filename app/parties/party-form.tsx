'use client';

import { useActionState } from 'react';
import { submitPartyInquiry, type PartyFormState } from './actions';

export default function PartyForm() {
  const [state, action, pending] = useActionState<PartyFormState, FormData>(submitPartyInquiry, {});
  if (state.ok) return <div className="party-success" role="status"><h3>Thank you for your inquiry.</h3><p>We’ve received your request and will contact you using the details you provided. Your booking is confirmed once you hear from our team.</p></div>;
  return <form className="party-form" action={action}>
    <div className="form-pair"><div><label htmlFor="party-name">Your name</label><input id="party-name" name="name" autoComplete="name" required maxLength={120} /></div><div><label htmlFor="party-email">Email</label><input id="party-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div></div>
    <div><label htmlFor="party-phone">Phone</label><input id="party-phone" name="phone" type="tel" autoComplete="tel" required maxLength={40} /></div>
    <div className="form-pair"><div><label htmlFor="party-date">Preferred date</label><input id="party-date" name="date" type="date" required /></div><div><label htmlFor="party-time">Preferred time (optional)</label><input id="party-time" name="time" type="time" /></div></div>
    <div className="form-pair"><div><label htmlFor="party-guests">Estimated number of guests</label><input id="party-guests" name="guests" type="number" min="1" step="1" required /></div><div><label htmlFor="party-occasion">Occasion (optional)</label><input id="party-occasion" name="occasion" placeholder="Birthday, work gathering…" maxLength={160} /></div></div>
    <div><label htmlFor="party-message">What do you have in mind?</label><textarea id="party-message" name="message" rows={5} maxLength={3000} required placeholder="Tell us about your event, food preferences, and any questions." /></div>
    <div className="form-trap" aria-hidden="true"><label htmlFor="party-website">Leave this field blank</label><input id="party-website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <p className="form-note">This is an inquiry. Our team will confirm availability and details with you.</p>
    {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
    <button className="button button-dark" type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send party inquiry'}</button>
  </form>;
}

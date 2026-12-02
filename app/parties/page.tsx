import type { Metadata } from 'next';
import Announcement from '../components/announcement';
import SiteHeader from '../components/site-header';
import SiteFooter from '../components/site-footer';
import { loadContent, telHref } from '../lib/content';
import PartyForm from './party-form';

export const metadata: Metadata = { title: 'Events & Catering | Jeff’s Seafood', description: 'Plan a celebration, group dinner, or off-site catered event with Jeff’s Seafood in Saint Albans, Vermont.' };

export default async function Parties() {
  const content = await loadContent();
  return <main id="main-content" className="parties-page">
    <a className="skip-link" href="#party-inquiry">Skip to party inquiry</a>
    <Announcement content={content} /><SiteHeader content={content} active="parties" />
    <section className="page-intro party-intro section-pad">
      <div><p className="eyebrow">Gather at Jeff’s</p><h1>Events &amp; Catering</h1><p>{content['gather.body']}</p><a className="text-link" href="#party-inquiry">Plan your event <span aria-hidden="true">↓</span></a></div>
      <figure><img src={content['gather.image']} alt={content['gather.image_alt']} width="900" height="1200" /></figure>
    </section>
    <section className="party-contact section-pad" id="party-inquiry" aria-labelledby="party-form-title">
      <div><p className="eyebrow">Let’s make a plan</p><h2 id="party-form-title">Tell us about your party.</h2><p>Share your date, guest count, and what you have in mind. We’ll get in touch to discuss the space, menu, and availability.</p><p>Prefer to talk? <a className="text-link" href={telHref(content)}>{content['site.phone_display']}</a></p></div>
      <PartyForm />
    </section>
    <SiteFooter content={content} />
  </main>;
}

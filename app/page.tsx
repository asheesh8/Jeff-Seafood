import Link from 'next/link';
import SiteHeader from './components/site-header';
import InteractiveMenu from './components/interactive-menu';
import SiteFooter from './components/site-footer';
import Announcement from './components/announcement';
import { loadContent, loadMenus, openingHours, telHref, withBreaks } from './lib/content';
import { GOOGLE_REVIEWS, REVIEW_SOURCE } from './lib/reviews';

export default async function Home() {
  const [content, menus] = await Promise.all([loadContent(), loadMenus()]);
  const phone = telHref(content);
  const hours = openingHours(content);
  return (
    <main id="main-content" className="home-page">
      <a className="skip-link" href="#menus">Skip to menus</a>
      <Announcement content={content} />
      <SiteHeader content={content} active="home" />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media" aria-hidden="true">
          <img src={content['hero.image']} alt="" fetchPriority="high" />
          <div className="hero-veil" />
        </div>
        <div className="hero-copy">
          {content['hero.eyebrow'] ? <p className="eyebrow eyebrow-light">{content['hero.eyebrow']}</p> : null}
          <h1 id="hero-title">{withBreaks(content['hero.title'])}</h1>
          <p className="hero-intro">{content['hero.intro']}</p>
          <div className="hero-actions">
            <a className="button button-light" href="#menus">{content['hero.cta_label']}</a>
            <a className="text-link text-link-light" href={phone}>Call to reserve <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="hero-hours">{hours.map(({ days, times }) => <div key={days}><span>{days}</span> <strong>{times}</strong></div>)}</div>
      </section>

      <section className="menu-section section-pad" id="menus" aria-labelledby="menus-title">
        <div className="section-heading">
          <div><p className="eyebrow">{content['menus.eyebrow']}</p><h2 id="menus-title">{content['menus.heading']}</h2></div>
          <div className="section-heading-copy"><p>{content['menus.body']}</p></div>
        </div>
        <InteractiveMenu menus={menus} image={content['menus.image']} imageAlt={content['menus.image_alt']} />
      </section>

      <section className="home-links section-pad" aria-label="More at Jeff’s">
        <article><p className="eyebrow">{content['home.story_eyebrow']}</p><h2>{content['home.story_heading']}</h2><p>{content['home.story_text']}</p><Link className="text-link" href="/our-story">{content['home.story_link']} <span aria-hidden="true">↗</span></Link></article>
        <article><p className="eyebrow">{content['home.gather_eyebrow']}</p><h2>{content['home.gather_heading']}</h2><p>{content['gather.body']}</p><Link className="text-link" href="/parties">{content['home.gather_link']} <span aria-hidden="true">↗</span></Link></article>
      </section>

      <section className="reviews-section section-pad" aria-labelledby="reviews-title">
        <div className="section-heading"><div><p className="eyebrow">Google reviews</p><h2 id="reviews-title">From our guests</h2></div><a className="text-link" href={content['site.reviews_url']} target="_blank" rel="noreferrer">Read reviews on Google <span aria-hidden="true">↗</span></a></div>
        <div className="review-grid">
          {GOOGLE_REVIEWS.map(review => <figure className="review" key={review.author}><blockquote>“{review.excerpt}”</blockquote><figcaption>{review.author}<a href={REVIEW_SOURCE} target="_blank" rel="noreferrer">Google review · View source ↗</a></figcaption></figure>)}
        </div>
      </section>

      <section className="visit-section section-pad" id="visit" aria-labelledby="visit-title">
        <div className="visit-heading"><p className="eyebrow eyebrow-light">{content['visit.eyebrow']}</p><h2 id="visit-title">{content['visit.heading']}</h2></div>
        <div className="visit-grid">
          <div><p className="visit-label">Reservations</p><a className="visit-primary" href={phone}>{content['site.phone_display']}</a><p>{content['visit.reservations_note']}</p></div>
          <div><p className="visit-label">Hours</p>{hours.map(({ days, times }) => <p key={days}><strong>{days}</strong><br />{times}</p>)}<p>{withBreaks(content['visit.hours_extra'])}</p><p><strong>{content['visit.hours_closed_days']}</strong><br />{content['visit.hours_closed_note']}</p></div>
          <div><p className="visit-label">Find us</p><address>{withBreaks(content['visit.address'])}</address><a className="text-link text-link-light" href={content['site.maps_url']} target="_blank" rel="noreferrer">Directions <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
      <SiteFooter content={content} />
    </main>
  );
}

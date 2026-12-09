import type { Metadata } from 'next';
import Link from 'next/link';
import Announcement from '../components/announcement';
import SiteHeader from '../components/site-header';
import SiteFooter from '../components/site-footer';
import { loadContent } from '../lib/content';

export const metadata: Metadata = { title: 'Our Story | Jeff’s Seafood', description: 'From a roadside seafood truck in 1979 to a downtown Saint Albans landmark beside Taylor Park.' };

export default async function OurStory() {
  const content = await loadContent();
  return <main id="main-content" className="story-page">
    <a className="skip-link" href="#story-title">Skip to our story</a>
    <Announcement content={content} /><SiteHeader content={content} active="story" />
    <section className="page-intro section-pad"><p className="eyebrow">Our Story</p><h1 id="story-title">{content['story.heading']}</h1></section>
    <section className="story-body section-pad" aria-label="The story of Jeff’s">
      <figure><img src={content['story.image']} alt={content['story.image_alt']} width="900" height="1200" />{content['story.image_caption'] ? <figcaption>{content['story.image_caption']}</figcaption> : null}</figure>
      <div className="story-prose"><p className="story-lede">{content['story.lede']}</p><p>{content['story.body']}</p><Link className="text-link" href="/#menus">Explore the menus <span aria-hidden="true">↗</span></Link></div>
    </section>
    <SiteFooter content={content} />
  </main>;
}

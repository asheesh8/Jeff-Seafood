import Link from 'next/link';
import { telHref, type Content } from '../lib/content';

export default function SiteFooter({ content }: { content: Content }) {
  return <>
    <footer className="site-footer">
      <div className="footer-brand"><Link href="/"><img src="/brand/jeffs-logo.png" alt={content['site.name'] + ' home'} width="280" height="160" loading="lazy" /></Link><p>65 North Main Street<br />Saint Albans, Vermont</p></div>
      <div className="footer-links">
        <div><p className="visit-label">Explore</p><Link href="/">Home</Link><Link href="/#menus">Menus</Link><Link href="/our-story">Our Story</Link><Link href="/jobs">Jobs</Link><Link href="/parties">Events &amp; Catering</Link></div>
        <div><p className="visit-label">Connect</p><a href={telHref(content)}>{content['site.phone_display']}</a><a href={content['site.instagram_url']} target="_blank" rel="noreferrer">Instagram ↗</a><a href={content['site.facebook_url']} target="_blank" rel="noreferrer">Facebook ↗</a><a href={content['site.reviews_url']} target="_blank" rel="noreferrer">Google reviews ↗</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {content['site.name']}</span><span>{content['site.footer_note']}</span></div>
    </footer>
    <nav className="mobile-actions" aria-label="Quick actions"><a href={telHref(content)}>Call to reserve</a><Link href="/#menus">View menus</Link></nav>
  </>;
}

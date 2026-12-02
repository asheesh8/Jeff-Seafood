'use client';
import Link from 'next/link';
import { useRef } from 'react';
import type { Content } from '../lib/content';

export default function SiteHeader({ content, active }: { content: Content; active: 'home' | 'story' | 'jobs' | 'parties' }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const links = [
    { href: '/#menus', label: 'Menus' },
    { href: '/our-story', label: 'Our Story', page: 'story' },
    { href: '/jobs', label: 'Jobs', page: 'jobs' },
    { href: '/parties', label: 'Events & Catering', page: 'parties' },
  ];
  const closeMenu = () => { if (menu.current) menu.current.open = false; };
  return <header className="site-header">
    <Link className="wordmark" href="/" aria-label={content['site.name'] + ' home'} aria-current={active === 'home' ? 'page' : undefined}><span>{content['site.wordmark_lead']}</span><small>{content['site.wordmark_small']}</small></Link>
    <nav className="desktop-nav" aria-label="Primary navigation">{links.map(link => <Link key={link.href} href={link.href} aria-current={active === link.page ? 'page' : undefined}>{link.label}</Link>)}</nav>
    <a className="header-cta" href={('tel:' + content['site.phone_dial'])}>Call to reserve</a>
    <details className="mobile-menu" ref={menu} onKeyDown={event => { if (event.key === 'Escape') { closeMenu(); menu.current?.querySelector('summary')?.focus(); } }}>
      <summary>Menu</summary>
      <nav aria-label="Mobile navigation" onClick={closeMenu}><Link href="/">Home</Link>{links.map(link => <Link key={link.href} href={link.href} aria-current={active === link.page ? 'page' : undefined}>{link.label}</Link>)}<a href={('tel:' + content['site.phone_dial'])}>Call to reserve</a></nav>
    </details>
  </header>;
}

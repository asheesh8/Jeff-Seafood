'use client';

import { useEffect, useState } from 'react';
import { signOutAction } from './actions';
import type { Content } from '../lib/content';
import type { GroupDef, JobItem, MenuItem } from '../lib/defaults';
import type { StorageStatus } from '../lib/store';
import ContentForm from './content-form';
import MenusPanel from './menus-panel';
import JobsPanel from './jobs-panel';
import HowTo from './how-to';
import { confirmLeave } from './dirty';
import PartiesPanel from './parties-panel';
import type { PartyInquiry } from '../lib/party-inquiries';

type Tile = { id: string; label: string; summary: string; icon: string };

const ICONS: Record<string, string> = {
  announcement: '📣',
  hours: '🕒',
  contact: '📞',
  hero: '🏠',
  'menus-text': '📝',
  'home-more': '🔗',
  story: '📖',
  gather: '🎉',
  'jobs-page': '📋',
  footer: '⚙️',
};

export default function Panel({
  groups,
  content,
  menus,
  jobs,
  storage,
  inquiries,
  unreadableInquiries,
  jobsInitialized,
}: {
  groups: GroupDef[];
  content: Content;
  menus: MenuItem[];
  jobs: JobItem[];
  storage: StorageStatus;
  inquiries: PartyInquiry[];
  unreadableInquiries: number;
  jobsInitialized: boolean;
}) {
  const [active, setActive] = useState('home');

  // Keep the open section in the address bar, so the browser's Back button and
  // a page refresh both land where the owner expects.
  useEffect(() => {
    const read = () => setActive(window.location.hash.slice(1) || 'home');
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);

  const go = (id: string) => {
    if (id === active || !confirmLeave()) return;
    window.history.pushState(null, '', id === 'home' ? '/admin' : `#${id}`);
    setActive(id);
    window.scrollTo({ top: 0 });
  };

  const tile = (group: GroupDef): Tile => ({
    id: `group:${group.id}`,
    label: group.label,
    summary: group.summary,
    icon: ICONS[group.id] ?? '✏️',
  });

  const weekly: Tile[] = [
    { id: 'menus', label: 'Menus & prices', summary: 'Dishes, prices and sections on each menu', icon: '🦞' },
    ...groups.filter((g) => g.area === 'weekly').map(tile),
    { id: 'parties', label: 'Party requests', summary: 'Read requests sent from the Events & Catering page', icon: '📬' },
    { id: 'jobs', label: 'Job openings', summary: 'Add or remove positions you are hiring for', icon: '🧑‍🍳' },
  ];
  const home = groups.filter((g) => g.area === 'home').map(tile);
  const other = groups.filter((g) => g.area === 'other').map(tile);

  const group = active.startsWith('group:')
    ? groups.find((candidate) => candidate.id === active.slice('group:'.length))
    : undefined;

  const navButton = (item: Tile) => (
    <button
      key={item.id}
      type="button"
      className="admin-side-item"
      aria-current={active === item.id}
      onClick={() => go(item.id)}
    >
      <span aria-hidden="true">{item.icon}</span> {item.label}
    </button>
  );

  return (
    <div className="admin-shell">
      <nav className="admin-side" aria-label="Admin sections">
        <span className="admin-brand">
          {content['site.wordmark_lead']}
          <small>Website editor</small>
        </span>

        <button type="button" aria-current={active === 'home'} onClick={() => go('home')}>
          <span aria-hidden="true">⭐</span> Start here
        </button>
        <span className="admin-side-label">Most used</span>
        {weekly.map(navButton)}
        <span className="admin-side-label">Home page</span>
        {home.map(navButton)}
        <span className="admin-side-label">Other pages</span>
        {other.map(navButton)}
        <button type="button" className="admin-side-item" aria-current={active === 'how-to'} onClick={() => go('how-to')}>
          <span aria-hidden="true">❓</span> Help
        </button>

        <div className="admin-side-foot">
          <a href="/" target="_blank" rel="noreferrer">Open my website ↗</a>
          <form action={signOutAction}>
            <button type="submit">Sign out</button>
          </form>
        </div>
      </nav>

      <main className="admin-main">
        {!storage.ready ? (
          <div className="admin-banner">
            <h3>Saving is not switched on yet</h3>
            <p>
              The website is showing its built-in wording. Nothing saved here will stick until
              storage is connected. (For whoever set up the site: add a Blob store to the Vercel
              project so <code>BLOB_READ_WRITE_TOKEN</code> is set, then redeploy.)
            </p>
          </div>
        ) : null}

        {storage.demoPassword && active === 'home' ? (
          <div className="admin-banner">
            <h3>This editor is still using the demo password</h3>
            <p>
              Anyone who knows the demo password could change the website. (For whoever set up the
              site: set an <code>ADMIN_PASSWORD</code> environment variable on the hosting project
              and redeploy. This notice then disappears.)
            </p>
          </div>
        ) : null}

        {active === 'home' ? (
          <>
            <header>
              <h2>What would you like to change today?</h2>
              <p>Press one of the boxes below. Nothing changes on your website until you press the green Save button.</p>
            </header>
            <TileGrid title="Most used" tiles={weekly} onPick={go} />
            <TileGrid title="Home page, from top to bottom" tiles={home} onPick={go} />
            <TileGrid title="Other pages" tiles={[...other, { id: 'how-to', label: 'Help', summary: 'How this editor works', icon: '❓' }]} onPick={go} />
          </>
        ) : active === 'menus' ? (
          <MenusPanel menus={menus} />
        ) : active === 'jobs' ? (
          <JobsPanel jobs={jobs} initialized={jobsInitialized} />
        ) : active === 'parties' ? (
          <PartiesPanel inquiries={inquiries} unreadable={unreadableInquiries} />
        ) : active === 'how-to' ? (
          <HowTo />
        ) : group ? (
          <ContentForm key={group.id} group={group} content={content} />
        ) : null}
      </main>
    </div>
  );
}

function TileGrid({ title, tiles, onPick }: { title: string; tiles: Tile[]; onPick: (id: string) => void }) {
  return (
    <section className="admin-tiles-section">
      <h3>{title}</h3>
      <div className="admin-tiles">
        {tiles.map((tile) => (
          <button key={tile.id} type="button" className="admin-tile" onClick={() => onPick(tile.id)}>
            <span className="admin-tile-icon" aria-hidden="true">{tile.icon}</span>
            <strong>{tile.label}</strong>
            <span>{tile.summary}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

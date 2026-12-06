import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '../../components/site-header';
import Announcement from '../../components/announcement';
import { loadContent, loadMenus, menuHref, telHref } from '../../lib/content';

type Props = { params: Promise<{ id: string }> };

async function findMenu(id: string) {
  const menus = await loadMenus();
  return { menus, menu: menus.find((candidate) => candidate.id === id) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const [content, { menu }] = await Promise.all([loadContent(), findMenu(id)]);
  if (!menu) return {};
  return {
    title: `${menu.title} menu | ${content['site.name']}`,
    description: menu.blurb || content['site.seo_description'],
  };
}

export default async function MenuPage({ params }: Props) {
  const { id } = await params;
  const [content, { menus, menu }] = await Promise.all([loadContent(), findMenu(id)]);
  if (!menu || !menu.dishes?.length) notFound();

  const phoneHref = telHref(content);
  const others = menus.filter((other) => other.id !== menu.id);

  return (
    <main id="main-content" className="jobs-page menu-page">
      <a className="skip-link" href="#dishes">Skip to the menu</a>
      <Announcement content={content} />
      <SiteHeader content={content} away />

      <section className="menu-page-intro section-pad" aria-labelledby="menu-title">
        <Link className="text-link text-link-light" href="/#menus">All menus</Link>
        <h1 id="menu-title">{menu.title}</h1>
        {menu.blurb ? <p>{menu.blurb}</p> : null}
      </section>

      <section className="menu-page-list section-pad" id="dishes">
        {menu.dishes.map((dish, index) =>
          dish.kind === 'heading' ? (
            <h2 className="menu-page-heading" key={index}>{dish.name}</h2>
          ) : (
            <div className="menu-dish" key={index}>
              <div className="menu-dish-line">
                <h3>{dish.name}</h3>
                <span className="menu-dish-dots" aria-hidden="true" />
                {dish.price ? <strong>{dish.price}</strong> : null}
              </div>
              {dish.description ? <p>{dish.description}</p> : null}
            </div>
          ),
        )}

        {menu.footnote ? <p className="menu-page-footnote">{menu.footnote}</p> : null}
        {menu.fileUrl ? (
          <p className="menu-page-footnote">
            <a href={menu.fileUrl} target="_blank" rel="noreferrer">
              See the printed {menu.title.toLowerCase()} menu ↗
            </a>
          </p>
        ) : null}
      </section>

      {others.length ? (
        <nav className="menu-page-others section-pad" aria-label="Other menus">
          <p className="visit-label">More menus</p>
          <div>
            {others.map((other) => {
              const href = menuHref(other, content);
              if (!href) return null;
              const external = !href.startsWith('/menus/');
              return (
                <a
                  key={other.id}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                >
                  {other.title}
                </a>
              );
            })}
          </div>
        </nav>
      ) : null}

      <footer className="jobs-footer">
        <Link className="wordmark" href="/" aria-label={`${content['site.name']} home`}>
          <span>{content['site.wordmark_lead']}</span>
          <small>{content['site.wordmark_small']}</small>
        </Link>
        <Link href="/#visit">Visit the restaurant</Link>
        <a href={phoneHref}>{content['site.phone_display']}</a>
        <span>© {new Date().getFullYear()} {content['site.name']}</span>
      </footer>
    </main>
  );
}

'use client';

import { useId, useState, type KeyboardEvent } from 'react';
import type { MenuItem } from '../lib/menu-types';

export default function InteractiveMenu({ menus, image, imageAlt }: { menus: MenuItem[]; image: string; imageAlt: string }) {
  const id = useId();
  const [selected, setSelected] = useState(menus[0]?.id ?? '');
  const [category, setCategory] = useState(menus[0]?.sections?.[0]?.id ?? 'all');
  const [query, setQuery] = useState('');
  const menu = menus.find(menu => menu.id === selected) ?? menus[0];
  if (!menu) return <p className="menu-empty">Our menu is being updated. Please call (802) 524-6135 for current selections.</p>;
  const printMenu = menu.id === "lunch" || menu.id === "dinner" ? { id: menu.id, pages: menu.id === "lunch" ? 2 : 3 } : null;
  const search = query.trim().toLowerCase();
  const sections = (menu.sections ?? []).filter(section => search || category === 'all' || category === section.id).map(section => ({ ...section, dishes: section.dishes.filter(dish => !search || `${dish.name} ${dish.description}`.toLowerCase().includes(search)) })).filter(section => section.dishes.length);
  const count = sections.reduce((total, section) => total + section.dishes.length, 0);
  function selectMenu(menu: MenuItem) { setSelected(menu.id); setCategory(menu.sections?.[0]?.id ?? 'all'); setQuery(''); }
  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % menus.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + menus.length) % menus.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = menus.length - 1;
    else return;
    event.preventDefault(); selectMenu(menus[next]);
    document.getElementById(`${id}-tab-${menus[next].id}`)?.focus();
  }
  return <div className="interactive-menu">
    <div className="menu-tabs" role="tablist" aria-label="Restaurant menus">{menus.map((item, index) => <button key={item.id} id={`${id}-tab-${item.id}`} type="button" role="tab" aria-selected={item.id === menu.id} aria-controls={`${id}-panel`} tabIndex={item.id === menu.id ? 0 : -1} onClick={() => selectMenu(item)} onKeyDown={event => navigateTabs(event, index)}>{item.title}</button>)}</div>
    <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${menu.id}`} tabIndex={0} className="menu-panel">
      {printMenu && <details className="print-menu" key={printMenu.id}>
        <summary>View {printMenu.id} menu images</summary>
        <a className="text-link" href={`/menus/2026-fall-${printMenu.id}.pdf`}>Open the {printMenu.id} menu PDF</a>
        <div className="print-menu-pages">{Array.from({ length: printMenu.pages }, (_, index) => {
          const page = index + 1;
          const source = `/menus/2026-fall-${printMenu.id}-${page}.jpg`;
          return <a href={source} key={page} aria-label={`Open ${printMenu.id} menu page ${page} at full size`}>
            <img src={source} alt={`Jeff’s Seafood ${printMenu.id} menu, page ${page} of ${printMenu.pages}`} width="1121" height="1450" loading="lazy" />
          </a>;
        })}</div>
      </details>}
      <div className="menu-toolbar"><p>{menu.blurb}</p><div className="menu-search"><label htmlFor={`${id}-search`}>Search this menu</label><input id={`${id}-search`} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search dishes or ingredients" /></div></div>
      <div className="menu-filters" role="group" aria-label="Menu sections"><button type="button" aria-pressed={!search && category === 'all'} onClick={() => { setCategory('all'); setQuery(''); }}>All</button>{menu.sections?.map(section => <button key={section.id} type="button" aria-pressed={!search && category === section.id} onClick={() => { setCategory(section.id); setQuery(''); }}>{section.title}</button>)}</div>
      <div className="interactive-menu-layout">
        <div className="dish-results">
          <p className="menu-result-count" role="status" aria-live="polite">{count} {count === 1 ? 'dish' : 'dishes'}{search ? ` matching “${query.trim()}”` : ''}</p>
          {sections.length ? sections.map(section => <section className="dish-section" key={section.id} aria-label={section.title}><h3>{section.title}</h3>{section.note ? <p className="dish-section-note">{section.note}</p> : null}<div className="dish-grid">{section.dishes.map(dish => <article className="menu-dish" key={dish.id}><div className="dish-title"><h4>{dish.name}</h4>{dish.price ? <span className="dish-price">{dish.price}</span> : null}</div>{dish.description ? <p>{dish.description}</p> : null}</article>)}</div></section>) : <div className="menu-empty"><p>No dishes match your search.</p><button type="button" className="text-link" onClick={() => setQuery('')}>Clear search</button></div>}
          {menu.note ? <p className="menu-service-note">{menu.note}</p> : null}
        </div>
        <figure className="interactive-menu-photo"><img src={image} alt={imageAlt} width="900" height="1100" loading="lazy" /></figure>
      </div>
    </div>
  </div>;
}

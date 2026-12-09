'use client';

import { useActionState, useState } from 'react';
import { deleteMenuAction, moveMenuAction, saveMenuAction, seedMenusAction, type ActionState } from './actions';
import type { MenuDish, MenuItem, MenuSection } from '../lib/menu-types';
import { Note, SaveBar, SubmitButton } from './widgets';
import { confirmLeave, markDirty } from './dirty';

function move<T>(items: T[], index: number, direction: number): T[] {
  const next = [...items]; const target = index + direction;
  if (target < 0 || target >= next.length) return next;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export default function MenusPanel({ menus }: { menus: MenuItem[] }) {
  const [editing, setEditing] = useState<string | null>(null);
  const [listState, listAction] = useActionState<ActionState, FormData>(
    async (previous, data) => {
      if (data.get('intent') === 'delete') return deleteMenuAction(previous, data);
      if (data.get('intent') === 'seed') return seedMenusAction();
      return moveMenuAction(previous, data);
    }, {},
  );
  const current = menus.find(menu => menu.id === editing) ?? null;
  return <>
    <header><h2>Menus &amp; prices</h2><p>The menus guests browse on the home page. Press <strong>Edit</strong> on a menu, open a section, change a dish or price, then press the green Save button.</p><a className="admin-see" href="/#menus" target="_blank" rel="noreferrer">See this on the website ↗</a></header>
    {editing ? <MenuForm key={editing} menu={current} onClose={() => setEditing(null)} /> : <div className="admin-actions menu-admin-top"><button className="admin-button" type="button" onClick={() => setEditing('__new')}>Add a menu</button><Note state={listState} /></div>}
    {menus.length ? <div className="admin-list">{menus.map((menu, index) => <div className="admin-item" key={menu.id}>
      <div><h4>{menu.title}{menu.status === 'draft' ? <span className="admin-tag">Hidden</span> : null}</h4><p>{menu.sections?.length ?? 0} sections · {menu.sections?.reduce((n, section) => n + section.dishes.length, 0) ?? 0} dishes</p></div>
      <div className="admin-item-tools">
        {[-1, 1].map(direction => <form action={listAction} key={direction}><input type="hidden" name="id" value={menu.id} /><input type="hidden" name="direction" value={direction < 0 ? 'up' : 'down'} /><SubmitButton variant="tiny" pendingLabel="…" disabled={direction < 0 ? index === 0 : index === menus.length - 1} aria-label={`Move ${menu.title} ${direction < 0 ? 'up' : 'down'}`}>{direction < 0 ? '↑' : '↓'}</SubmitButton></form>)}
        <button className="admin-button admin-button-quiet admin-button-tiny" type="button" onClick={() => setEditing(menu.id)}>Edit {menu.title}</button>
        <form action={listAction} onSubmit={event => { if (!confirm(`Remove “${menu.title}” and its dishes?`)) event.preventDefault(); }}><input type="hidden" name="intent" value="delete" /><input type="hidden" name="id" value={menu.id} /><SubmitButton variant="danger" pendingLabel="…">Remove</SubmitButton></form>
      </div>
    </div>)}</div> : <form className="admin-empty" action={listAction}><input type="hidden" name="intent" value="seed" /><p>No menus are published. Restore the imported 2026 menus or add your own.</p><SubmitButton>Restore imported menus</SubmitButton></form>}
  </>;
}

function MenuForm({ menu, onClose }: { menu: MenuItem | null; onClose: () => void }) {
  const [sections, setSections] = useState<MenuSection[]>(() => structuredClone(menu?.sections ?? []));
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(menu?.sections?.[0] ? [menu.sections[0].id] : []));
  const [changed, setChanged] = useState(false);
  const touch = () => { setChanged(true); markDirty(true); };
  const [state, action] = useActionState<ActionState, FormData>(async (previous, data) => {
    const result = await saveMenuAction(previous, data);
    if (result.ok) { setChanged(false); markDirty(false); }
    if (result.ok && !menu) onClose();
    return result;
  }, {});
  const edit = (change: (current: MenuSection[]) => MenuSection[]) => { touch(); setSections(change); };
  const close = () => { if (confirmLeave()) { markDirty(false); onClose(); } };
  const updateSection = (id: string, changes: Partial<MenuSection>) => edit(current => current.map(section => section.id === id ? { ...section, ...changes } : section));
  const updateDish = (sectionId: string, dishId: string, changes: Partial<MenuDish>) => edit(current => current.map(section => section.id === sectionId ? { ...section, dishes: section.dishes.map(dish => dish.id === dishId ? { ...dish, ...changes } : dish) } : section));
  return <form className="admin-card menu-editor" action={action} onInput={touch}>
    <h3>{menu ? `Edit ${menu.title}` : 'Add a menu'}</h3>
    {menu ? <input type="hidden" name="id" value={menu.id} /> : null}
    <input type="hidden" name="sections" value={JSON.stringify(sections)} />
    <div className="admin-row"><div className="admin-field"><label htmlFor="menu-title">Menu name</label><input id="menu-title" name="title" defaultValue={menu?.title ?? ''} required maxLength={120} /></div><div className="admin-field"><label htmlFor="menu-status">Show menu</label><select id="menu-status" name="status" defaultValue={menu?.status ?? 'published'}><option value="published">Show on the website</option><option value="draft">Hide for now</option></select></div></div>
    <div className="admin-field"><label htmlFor="menu-blurb">Menu description</label><textarea id="menu-blurb" name="blurb" defaultValue={menu?.blurb ?? ''} maxLength={500} rows={2} /></div>
    <div className="admin-field"><label htmlFor="menu-note">Service notes (optional)</label><textarea id="menu-note" name="note" defaultValue={menu?.note ?? ''} maxLength={2000} rows={3} /></div>
    <h3>Sections &amp; dishes</h3><p className="admin-help">Open a section to edit its dishes. Prices can include sizes or “Market price.” Hide a dish when it is unavailable.</p>
    {sections.map((section, sectionIndex) => <details className="menu-section-editor" key={section.id} open={expanded.has(section.id)} onToggle={event => {
      const open = event.currentTarget.open;
      setExpanded(current => {
        if (current.has(section.id) === open) return current;
        const next = new Set(current);
        if (open) next.add(section.id); else next.delete(section.id);
        return next;
      });
    }}>
      <summary>{section.title || 'New section'} <span>{section.dishes.length} dishes{section.status === 'draft' ? ' · Hidden' : ''}</span></summary>
      <div className="menu-section-editor-body">
        <div className="admin-row"><div className="admin-field"><label htmlFor={section.id + '-title'}>Section name</label><input id={section.id + '-title'} value={section.title} onChange={event => updateSection(section.id, { title: event.target.value })} required maxLength={120} /></div><div className="admin-field"><label htmlFor={section.id + '-status'}>Show section</label><select id={section.id + '-status'} value={section.status} onChange={event => updateSection(section.id, { status: event.target.value as MenuSection['status'] })}><option value="published">Show on the website</option><option value="draft">Hide for now</option></select></div></div>
        <div className="admin-field"><label htmlFor={section.id + '-note'}>Section note (optional)</label><textarea id={section.id + '-note'} value={section.note} onChange={event => updateSection(section.id, { note: event.target.value })} maxLength={2000} rows={2} /></div>
        <div className="menu-edit-tools"><button type="button" className="admin-button admin-button-quiet admin-button-tiny" disabled={sectionIndex === 0} aria-label={'Move ' + section.title + ' section up'} onClick={() => edit(current => move(current, sectionIndex, -1))}>↑ Section</button><button type="button" className="admin-button admin-button-quiet admin-button-tiny" disabled={sectionIndex === sections.length - 1} aria-label={'Move ' + section.title + ' section down'} onClick={() => edit(current => move(current, sectionIndex, 1))}>↓ Section</button><button type="button" className="admin-button admin-button-danger admin-button-tiny" onClick={() => { if (confirm('Remove this section and its dishes? Save the menu to apply.')) edit(current => current.filter(item => item.id !== section.id)); }}>Remove section</button></div>
        {section.dishes.map((dish, dishIndex) => <fieldset className="dish-editor" key={dish.id}><legend>{dish.name || 'New dish'}</legend>
          <div className="admin-row"><div className="admin-field"><label htmlFor={section.id + dish.id + '-name'}>Dish name</label><input id={section.id + dish.id + '-name'} value={dish.name} onChange={event => updateDish(section.id, dish.id, { name: event.target.value })} required maxLength={160} /></div><div className="admin-field"><label htmlFor={section.id + dish.id + '-price'}>Price</label><input id={section.id + dish.id + '-price'} value={dish.price} onChange={event => updateDish(section.id, dish.id, { price: event.target.value })} maxLength={100} placeholder="$18 or Market price" /></div></div>
          <div className="admin-field"><label htmlFor={section.id + dish.id + '-description'}>Dish description</label><textarea id={section.id + dish.id + '-description'} value={dish.description} onChange={event => updateDish(section.id, dish.id, { description: event.target.value })} maxLength={1500} rows={2} /></div>
          <div className="menu-edit-tools"><label className="dish-visibility"><input type="checkbox" checked={dish.status === 'published'} onChange={event => updateDish(section.id, dish.id, { status: event.target.checked ? 'published' : 'draft' })} /> Show dish</label><button type="button" className="admin-button admin-button-quiet admin-button-tiny" disabled={dishIndex === 0} aria-label={'Move ' + dish.name + ' up'} onClick={() => updateSection(section.id, { dishes: move(section.dishes, dishIndex, -1) })}>↑</button><button type="button" className="admin-button admin-button-quiet admin-button-tiny" disabled={dishIndex === section.dishes.length - 1} aria-label={'Move ' + dish.name + ' down'} onClick={() => updateSection(section.id, { dishes: move(section.dishes, dishIndex, 1) })}>↓</button><button type="button" className="admin-button admin-button-danger admin-button-tiny" onClick={() => updateSection(section.id, { dishes: section.dishes.filter(item => item.id !== dish.id) })}>Remove dish</button></div>
        </fieldset>)}
        <button type="button" className="admin-button admin-button-quiet" onClick={() => updateSection(section.id, { dishes: [...section.dishes, { id: crypto.randomUUID(), name: '', description: '', price: '', status: 'published' }] })}>Add dish to {section.title || 'section'}</button>
      </div>
    </details>)}
    <button type="button" className="admin-button admin-button-quiet" onClick={() => {
      const id = crypto.randomUUID();
      edit(current => [...current, { id, title: '', note: '', status: 'published', dishes: [] }]);
      setExpanded(current => new Set(current).add(id));
    }}>Add section</button>
    <SaveBar state={state} changed={changed} label={menu ? 'Save this menu' : 'Add this menu'}><button className="admin-button admin-button-quiet" type="button" onClick={close}>Close editor</button></SaveBar>
  </form>;
}

'use client';

import { useActionState, useState } from 'react';
import {
  deleteMenuAction,
  moveMenuAction,
  saveMenuAction,
  seedMenusAction,
  type ActionState,
} from './actions';
import type { Dish, MenuItem } from '../lib/defaults';
import { confirmLeave, markDirty } from './dirty';
import { preparePhoto, setInputFile } from './photo';
import { Note, SaveBar, SubmitButton } from './widgets';

export default function MenusPanel({ menus, canUpload }: { menus: MenuItem[]; canUpload: boolean }) {
  const [editing, setEditing] = useState<string | 'new' | null>(null);
  // Changes only when a menu is opened from the list, so the form is not reset
  // when a brand-new menu gets its id after the first save.
  const [formKey, setFormKey] = useState(0);
  const open = (id: string | 'new') => {
    setEditing(id);
    setFormKey((key) => key + 1);
  };
  const [listState, listAction] = useActionState<ActionState, FormData>(
    async (prev: ActionState, formData: FormData) => {
      const intent = formData.get('intent');
      if (intent === 'delete') return deleteMenuAction(prev, formData);
      if (intent === 'seed') return seedMenusAction();
      return moveMenuAction(prev, formData);
    },
    {},
  );

  const current = editing && editing !== 'new' ? menus.find((menu) => menu.id === editing) ?? null : null;

  if (editing !== null) {
    return (
      <MenuForm
        key={formKey}
        menu={current}
        canUpload={canUpload}
        onClose={() => {
          if (!confirmLeave()) return;
          setEditing(null);
          window.scrollTo({ top: 0 });
        }}
        onCreated={(id) => setEditing(id)}
      />
    );
  }

  return (
    <>
      <header>
        <h2>Menus &amp; prices</h2>
        <p>
          The list of menus on the home page. For each menu you can <strong>type the dishes and
          prices</strong>, or <strong>add a photo or PDF</strong> of your printed menu — or both.
        </p>
        <a className="admin-see" href="/#menus" target="_blank" rel="noreferrer">See this on the website ↗</a>
      </header>

      {menus.length === 0 ? (
        <form className="admin-card admin-empty" action={listAction}>
          <input type="hidden" name="intent" value="seed" />
          <h3>Let’s get your menus set up</h3>
          <p>
            Right now the website shows six starting menus: Lunch, Dinner, Dessert, Drinks, Wine,
            and Kids &amp; platters. Press the button to start editing them.
          </p>
          <SubmitButton pendingLabel="Setting up…">Start editing my menus</SubmitButton>
          <Note state={listState} />
        </form>
      ) : (
        <>
          <div className="admin-toolbar">
            <button type="button" className="admin-button" onClick={() => open('new')}>
              ＋ Add a new menu
            </button>
            <Note state={listState} />
          </div>

          <div className="admin-list">
            {menus.map((menu, index) => (
              <div className="admin-item" key={menu.id}>
                <div>
                  <h4>
                    {menu.title}
                    {menu.status === 'draft' ? <span className="admin-tag">Hidden</span> : null}
                  </h4>
                  <p>
                    {(() => {
                      const count = menu.dishes?.filter((dish) => dish.kind === 'dish').length ?? 0;
                      return count ? `${count} ${count === 1 ? 'dish' : 'dishes'} typed in` : 'No dishes typed in';
                    })()}
                    {menu.fileUrl ? ` · ${menu.fileType === 'application/pdf' ? 'PDF' : 'Photo'} attached` : ''}
                  </p>
                </div>
                <div className="admin-item-tools">
                  <button type="button" className="admin-button" onClick={() => open(menu.id)}>
                    Edit
                  </button>
                  <form action={listAction}>
                    <input type="hidden" name="id" value={menu.id} />
                    <input type="hidden" name="direction" value="up" />
                    <SubmitButton variant="quiet" pendingLabel="…" disabled={index === 0} aria-label={`Move ${menu.title} up`}>
                      ▲ Up
                    </SubmitButton>
                  </form>
                  <form action={listAction}>
                    <input type="hidden" name="id" value={menu.id} />
                    <input type="hidden" name="direction" value="down" />
                    <SubmitButton
                      variant="quiet"
                      pendingLabel="…"
                      disabled={index === menus.length - 1}
                      aria-label={`Move ${menu.title} down`}
                    >
                      ▼ Down
                    </SubmitButton>
                  </form>
                  <form
                    action={listAction}
                    onSubmit={(event) => {
                      if (!confirm(`Delete the “${menu.title}” menu from your website?\n\nTip: you can hide a menu instead, from its Edit screen.`)) {
                        event.preventDefault();
                      }
                    }}
                  >
                    <input type="hidden" name="intent" value="delete" />
                    <input type="hidden" name="id" value={menu.id} />
                    <SubmitButton variant="danger" pendingLabel="…">Delete</SubmitButton>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

const blankDish = (kind: Dish['kind'] = 'dish'): Dish => ({ kind, name: '', description: '', price: '' });

function MenuForm({
  menu,
  canUpload,
  onClose,
  onCreated,
}: {
  menu: MenuItem | null;
  canUpload: boolean;
  onClose: () => void;
  onCreated: (id: string) => void;
}) {
  const [changed, setChanged] = useState(false);
  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const result = await saveMenuAction(prev, formData);
    if (result.ok) {
      setChanged(false);
      markDirty(false);
      if (!menu && result.id) onCreated(result.id);
    }
    return result;
  }, {});
  const [dishes, setDishes] = useState<Dish[]>(menu?.dishes?.length ? menu.dishes : [blankDish()]);
  const [removeFile, setRemoveFile] = useState(false);
  const [fileNote, setFileNote] = useState<{ error?: string; picked?: string }>({});

  const touch = () => {
    setChanged(true);
    markDirty(true);
  };


  const updateDish = (index: number, patch: Partial<Dish>) => {
    setDishes(dishes.map((dish, i) => (i === index ? { ...dish, ...patch } : dish)));
    touch();
  };
  const moveDish = (index: number, step: number) => {
    const target = index + step;
    if (target < 0 || target >= dishes.length) return;
    const next = [...dishes];
    [next[index], next[target]] = [next[target], next[index]];
    setDishes(next);
    touch();
  };
  const removeDish = (index: number) => {
    const dish = dishes[index];
    if ((dish.name || dish.price) && !confirm(`Remove “${dish.name || 'this line'}” from the menu?`)) return;
    setDishes(dishes.filter((_, i) => i !== index));
    touch();
  };
  const addDish = (kind: Dish['kind']) => {
    setDishes([...dishes, blankDish(kind)]);
    touch();
  };

  async function onPickFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      if (file.type === 'application/pdf') {
        if (file.size > 4 * 1024 * 1024) {
          throw new Error('That PDF is too big (over 4 MB). Try a photo of the menu instead.');
        }
      } else {
        setInputFile(event.target, await preparePhoto(file));
      }
      setFileNote({ picked: file.name });
      setRemoveFile(false);
      touch();
    } catch (error) {
      event.target.value = '';
      setFileNote({ error: error instanceof Error ? error.message : 'That file could not be used.' });
    }
  }

  return (
    <>
      <header>
        <button type="button" className="admin-back" onClick={onClose}>
          ← Back to all menus
        </button>
        <h2>{menu ? `${menu.title} menu` : 'Add a new menu'}</h2>
        <p>Type each dish and its price. Use a heading to split the menu into parts, like “Appetizers” or “Entrées”.</p>
        {menu?.dishes?.length ? (
          <a className="admin-see" href={`/menus/${menu.id}`} target="_blank" rel="noreferrer">
            See this menu on the website ↗
          </a>
        ) : null}
      </header>

      <form className="admin-card" action={action} onInput={touch}>
        {menu ? <input type="hidden" name="id" value={menu.id} /> : null}
        <input type="hidden" name="dishes" value={JSON.stringify(dishes)} />
        <input type="hidden" name="remove_file" value={removeFile ? 'yes' : 'no'} />

        <div className="admin-field">
          <label htmlFor="menu-title">Menu name</label>
          <input id="menu-title" name="title" type="text" defaultValue={menu?.title ?? ''} placeholder="For example: Dinner" required />
        </div>

        <div className="admin-field">
          <label htmlFor="menu-blurb">One line about this menu</label>
          <p className="admin-help">Shown under the menu name on the home page.</p>
          <input id="menu-blurb" name="blurb" type="text" defaultValue={menu?.blurb ?? ''} />
        </div>

        <div className="admin-field">
          <label htmlFor="menu-status">Show this menu on the website?</label>
          <select id="menu-status" name="status" defaultValue={menu?.status ?? 'published'}>
            <option value="published">Yes — show it</option>
            <option value="draft">No — hide it for now</option>
          </select>
        </div>

        <fieldset className="admin-field admin-dishes">
          <legend className="admin-label">Dishes and prices</legend>
          <p className="admin-help">
            Leave the dishes empty if you only want to use a photo or PDF of the menu (below).
          </p>

          {dishes.map((dish, index) =>
            dish.kind === 'heading' ? (
              <div className="admin-dish admin-dish-heading" key={index}>
                <label>
                  <span>Heading</span>
                  <input
                    type="text"
                    value={dish.name}
                    placeholder="For example: Appetizers"
                    onChange={(event) => updateDish(index, { name: event.target.value })}
                  />
                </label>
                <DishTools index={index} count={dishes.length} onMove={moveDish} onRemove={removeDish} />
              </div>
            ) : (
              <div className="admin-dish" key={index}>
                <div className="admin-dish-fields">
                  <label className="admin-dish-name">
                    <span>Dish</span>
                    <input
                      type="text"
                      value={dish.name}
                      placeholder="For example: Fried Clam Plate"
                      onChange={(event) => updateDish(index, { name: event.target.value })}
                    />
                  </label>
                  <label className="admin-dish-price">
                    <span>Price</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={dish.price}
                      placeholder="$24"
                      onChange={(event) => updateDish(index, { price: event.target.value })}
                    />
                  </label>
                  <label className="admin-dish-desc">
                    <span>Description (optional)</span>
                    <input
                      type="text"
                      value={dish.description}
                      placeholder="For example: Served with fries and coleslaw"
                      onChange={(event) => updateDish(index, { description: event.target.value })}
                    />
                  </label>
                </div>
                <DishTools index={index} count={dishes.length} onMove={moveDish} onRemove={removeDish} />
              </div>
            ),
          )}

          <div className="admin-toolbar">
            <button type="button" className="admin-button admin-button-quiet" onClick={() => addDish('dish')}>
              ＋ Add a dish
            </button>
            <button type="button" className="admin-button admin-button-quiet" onClick={() => addDish('heading')}>
              ＋ Add a heading
            </button>
          </div>
        </fieldset>

        <div className="admin-field">
          <label htmlFor="menu-footnote">Small print at the bottom (optional)</label>
          <input
            id="menu-footnote"
            name="footnote"
            type="text"
            defaultValue={menu?.footnote ?? ''}
            placeholder="For example: Prices and selections may change."
          />
        </div>

        <div className="admin-field">
          <span className="admin-label">Photo or PDF of the printed menu (optional)</span>
          <p className="admin-help">
            If you have not typed any dishes, visitors see this file when they tap the menu.
          </p>
          {menu?.fileUrl && !removeFile ? (
            <p className="admin-help">
              <a href={menu.fileUrl} target="_blank" rel="noreferrer">Look at the file attached now ↗</a>{' '}
              <button
                type="button"
                className="admin-button admin-button-danger"
                onClick={() => {
                  setRemoveFile(true);
                  touch();
                }}
              >
                Remove it
              </button>
            </p>
          ) : null}
          {removeFile ? (
            <p className="admin-note admin-note-warn">The attached file will be removed when you save.</p>
          ) : null}
          <input
            id="menu-file"
            className="admin-visually-hidden"
            name="file"
            type="file"
            accept="image/*,application/pdf"
            disabled={!canUpload}
            onChange={onPickFile}
          />
          <label htmlFor="menu-file" className="admin-button admin-button-quiet" aria-disabled={!canUpload}>
            📄  Choose a photo or PDF
          </label>
          {fileNote.picked ? (
            <p className="admin-note admin-note-warn">Chosen: {fileNote.picked}. Press Save to put it on the website.</p>
          ) : null}
          {fileNote.error ? <p className="admin-note admin-note-bad">{fileNote.error}</p> : null}
        </div>

        <div className="admin-field">
          <label htmlFor="menu-link">Or send people to another web address (optional)</label>
          <p className="admin-help">Only used when there are no dishes and no file.</p>
          <input id="menu-link" name="link_url" type="url" defaultValue={menu?.linkUrl ?? ''} />
        </div>

        <SaveBar state={state} changed={changed} label={menu ? 'Save this menu' : 'Add this menu'}>
          <button type="button" className="admin-button admin-button-quiet" onClick={onClose}>
            Back to all menus
          </button>
        </SaveBar>
      </form>
    </>
  );
}

function DishTools({
  index,
  count,
  onMove,
  onRemove,
}: {
  index: number;
  count: number;
  onMove: (index: number, step: number) => void;
  onRemove: (index: number) => void;
}) {
  return (
    <div className="admin-dish-tools">
      <button type="button" className="admin-button admin-button-quiet" disabled={index === 0} onClick={() => onMove(index, -1)} aria-label="Move up">
        ▲
      </button>
      <button type="button" className="admin-button admin-button-quiet" disabled={index === count - 1} onClick={() => onMove(index, 1)} aria-label="Move down">
        ▼
      </button>
      <button type="button" className="admin-button admin-button-danger" onClick={() => onRemove(index)}>
        Remove
      </button>
    </div>
  );
}

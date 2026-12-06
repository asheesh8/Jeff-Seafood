'use client';

import { useActionState, useRef, useState } from 'react';
import { resetGroupAction, saveContentAction, type ActionState } from './actions';
import type { Content } from '../lib/content';
import type { FieldDef, GroupDef } from '../lib/defaults';
import { markDirty } from './dirty';
import { preparePhoto, setInputFile } from './photo';
import { Note, SaveBar, SubmitButton } from './widgets';

export default function ContentForm({ group, content }: { group: GroupDef; content: Content }) {
  const [changed, setChanged] = useState(false);
  const [state, formAction] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const result = await saveContentAction(prev, formData);
    // A successful save means nothing is waiting any more.
    if (result.ok) {
      setChanged(false);
      markDirty(false);
    }
    return result;
  }, {});
  const [resetState, resetAction] = useActionState<ActionState, FormData>(resetGroupAction, {});

  const onChange = () => {
    setChanged(true);
    markDirty(true);
  };

  return (
    <>
      <header>
        <h2>{group.label}</h2>
        <p>{group.blurb}</p>
        <a className="admin-see" href={group.anchor} target="_blank" rel="noreferrer">
          See this on the website ↗
        </a>
      </header>

      <form className="admin-card" action={formAction} onInput={onChange} onChange={onChange}>
        <input type="hidden" name="group" value={group.id} />

        {group.fields.map((field) => (
          <Field
            key={field.key}
            field={field}
            value={content[field.key] ?? ''}
            alt={field.altKey ? (content[field.altKey] ?? '') : ''}
            onChange={onChange}
          />
        ))}

        <SaveBar state={state} changed={changed} />
      </form>

      <details className="admin-card admin-reset">
        <summary>Made a mistake? Put this section back the way it was</summary>
        <form
          action={resetAction}
          onSubmit={(event) => {
            if (!confirm(`Put every box in “${group.label}” back to the original wording?`)) {
              event.preventDefault();
            }
          }}
        >
          <input type="hidden" name="group" value={group.id} />
          <p>
            This puts every box above back to the wording the website started with. Your other
            sections are not touched.
          </p>
          <div className="admin-actions">
            <SubmitButton variant="quiet" pendingLabel="Restoring…">
              Restore the original wording
            </SubmitButton>
            <Note state={resetState} />
          </div>
        </form>
      </details>
    </>
  );
}

function Field({
  field,
  value,
  alt,
  onChange,
}: {
  field: FieldDef;
  value: string;
  alt: string;
  onChange: () => void;
}) {
  const id = field.key;

  if (field.type === 'toggle') {
    return (
      <div className="admin-field admin-switch">
        <input id={id} name={field.key} type="checkbox" defaultChecked={value === 'true'} />
        <label htmlFor={id}>{field.label}</label>
      </div>
    );
  }

  if (field.type === 'image') return <PhotoField field={field} value={value} alt={alt} onChange={onChange} />;
  if (field.type === 'rows') return <RowsField field={field} value={value} onChange={onChange} />;

  return (
    <div className="admin-field">
      <label htmlFor={id}>{field.label}</label>
      {field.help ? <p className="admin-help">{field.help}</p> : null}
      {field.type === 'text' ? (
        <input id={id} name={field.key} type="text" defaultValue={value} />
      ) : (
        <textarea
          id={id}
          name={field.key}
          defaultValue={value}
          rows={field.type === 'lines' ? Math.max(2, value.split('\n').length + 1) : 4}
        />
      )}
    </div>
  );
}

function PhotoField({
  field,
  value,
  alt,
  onChange,
}: {
  field: FieldDef;
  value: string;
  alt: string;
  onChange: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(value);
  const [status, setStatus] = useState<{ busy?: boolean; error?: string; picked?: string }>({});

  async function onPick(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus({ busy: true });
    try {
      const prepared = await preparePhoto(file);
      setInputFile(event.target, prepared);
      setPreview(URL.createObjectURL(prepared));
      setStatus({ picked: file.name });
      onChange();
    } catch (error) {
      event.target.value = '';
      setStatus({ error: error instanceof Error ? error.message : 'That photo could not be used.' });
    }
  }

  return (
    <div className="admin-field admin-photo">
      <span className="admin-label">{field.label}</span>
      {field.help ? <p className="admin-help">{field.help}</p> : null}

      <div className="admin-photo-box">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {preview ? <img src={preview} alt="" /> : <span className="admin-photo-empty">No photo yet</span>}
        <div>
          <input
            ref={input}
            id={`${field.key}__file`}
            className="admin-visually-hidden"
            type="file"
            name={`${field.key}__file`}
            accept="image/*"
            onChange={onPick}
          />
          <label htmlFor={`${field.key}__file`} className="admin-button admin-button-quiet">
            {status.busy ? 'Getting the photo ready…' : '📷  Choose a new photo'}
          </label>
          {status.picked ? (
            <p className="admin-note admin-note-warn">
              New photo chosen. Press the green <strong>Save changes</strong> button to put it on the
              website.
            </p>
          ) : null}
          {status.error ? <p className="admin-note admin-note-bad">{status.error}</p> : null}
        </div>
      </div>

      {/* The current address is kept so saving without a new photo leaves it unchanged. */}
      <input type="hidden" name={field.key} value={value} />

      {field.altKey ? (
        <div className="admin-subfield">
          <label htmlFor={field.altKey}>Describe the photo in a few words</label>
          <p className="admin-help">Read aloud to blind visitors and used by Google. For example: “Lobster roll on a plate”.</p>
          <input id={field.altKey} name={field.altKey} type="text" defaultValue={alt} />
        </div>
      ) : null}
    </div>
  );
}

/** Lines like `1979 | Roadside seafood truck` shown as rows of boxes. */
function RowsField({ field, value, onChange }: { field: FieldDef; value: string; onChange: () => void }) {
  const columns = field.columns ?? ['Text'];
  const parse = () =>
    value
      .split('\n')
      .filter((line) => line.trim())
      .map((line) => {
        const cells = line.split('|').map((cell) => cell.trim());
        return columns.map((_, index) => cells[index] ?? '');
      });

  const [rows, setRows] = useState<string[][]>(parse);

  const update = (next: string[][]) => {
    setRows(next);
    onChange();
  };

  // "|" separates the columns when saved, so it can't appear inside a box.
  const serialized = rows
    .filter((row) => row.some((cell) => cell.trim()))
    .map((row) => row.map((cell) => cell.replace(/\|/g, '/').trim()).join(' | '))
    .join('\n');

  return (
    <fieldset className="admin-field admin-rows">
      <legend className="admin-label">{field.label}</legend>
      {field.help ? <p className="admin-help">{field.help}</p> : null}
      <input type="hidden" name={field.key} value={serialized} />

      {rows.map((row, rowIndex) => (
        <div className="admin-rows-row" key={rowIndex}>
          {columns.map((column, columnIndex) => (
            <label key={column} className={columnIndex === 0 && columns.length > 1 ? 'admin-rows-first' : undefined}>
              <span>{column}</span>
              <input
                type="text"
                value={row[columnIndex]}
                onChange={(event) => {
                  const next = rows.map((r) => [...r]);
                  next[rowIndex][columnIndex] = event.target.value;
                  update(next);
                }}
              />
            </label>
          ))}
          <button
            type="button"
            className="admin-button admin-button-danger"
            onClick={() => update(rows.filter((_, index) => index !== rowIndex))}
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        className="admin-button admin-button-quiet"
        onClick={() => update([...rows, columns.map(() => '')])}
      >
        ＋ {field.addLabel ?? 'Add a line'}
      </button>
    </fieldset>
  );
}

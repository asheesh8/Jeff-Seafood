'use client';

import { useFormStatus } from 'react-dom';
import type { ActionState } from './actions';

/** A submit button that disables itself and reports progress while pending. */
export function SubmitButton({
  children,
  variant = 'primary',
  pendingLabel,
  ...rest
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'quiet' | 'danger' | 'tiny';
  pendingLabel?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { pending } = useFormStatus();

  const className = [
    'admin-button',
    variant === 'quiet' ? 'admin-button-quiet' : '',
    variant === 'danger' ? 'admin-button-danger' : '',
    variant === 'tiny' ? 'admin-button-quiet admin-button-tiny' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="submit" className={className} disabled={pending} {...rest}>
      {pending ? (pendingLabel ?? 'Saving…') : children}
    </button>
  );
}

export function Note({ state }: { state: ActionState }) {
  if (state.error) return <p className="admin-note admin-note-bad" role="alert">{state.error}</p>;
  if (state.ok) return <p className="admin-note admin-note-ok" role="status">✓ {state.ok}</p>;
  return null;
}

/**
 * The big save button, pinned to the bottom of the screen so it is always in
 * reach, with a plain-words status beside it.
 */
export function SaveBar({
  state,
  changed,
  label = 'Save changes',
  children,
}: {
  state: ActionState;
  changed: boolean;
  label?: string;
  children?: React.ReactNode;
}) {
  const { pending } = useFormStatus();

  let message: React.ReactNode = null;
  if (pending) message = <p className="admin-note admin-note-warn">Saving… please wait.</p>;
  else if (changed) message = <p className="admin-note admin-note-warn">You have changes that are not saved yet.</p>;
  else if (state.error) message = <p className="admin-note admin-note-bad" role="alert">{state.error}</p>;
  else if (state.ok) message = <p className="admin-note admin-note-ok" role="status">✓ {state.ok}</p>;

  return (
    <div className={`admin-savebar${changed ? ' admin-savebar-changed' : ''}`}>
      <button type="submit" className="admin-button admin-button-save" disabled={pending}>
        {pending ? 'Saving…' : label}
      </button>
      {children}
      {message}
    </div>
  );
}

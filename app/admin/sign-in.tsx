'use client';

import { useActionState, useState } from 'react';
import { signInAction, type ActionState } from './actions';
import { SubmitButton } from './widgets';

export default function SignIn() {
  const [state, formAction] = useActionState<ActionState, FormData>(signInAction, {});
  const [show, setShow] = useState(false);

  return (
    <div className="admin-gate">
      <form action={formAction}>
        <h1>Jeff’s</h1>
        <p>Sign in to change your website.</p>

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type={show ? 'text' : 'password'}
          autoComplete="current-password"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          autoFocus
        />
        <label className="admin-show">
          <input type="checkbox" checked={show} onChange={(event) => setShow(event.target.checked)} />
          Show the password as I type
        </label>

        <SubmitButton pendingLabel="Signing in…">Sign in</SubmitButton>

        {state.error ? <p className="admin-note admin-note-bad" role="alert">{state.error}</p> : null}
      </form>
    </div>
  );
}

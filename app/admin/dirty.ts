'use client';

// Tracks whether the screen has unsaved changes, so leaving it (switching
// section, closing the tab) can ask first instead of silently losing typing.

let dirty = false;

export function markDirty(value = true) {
  dirty = value;
}

export function isDirty() {
  return dirty;
}

/** Asks before discarding unsaved changes. Returns true when it is fine to leave. */
export function confirmLeave(): boolean {
  if (!dirty) return true;
  const leave = window.confirm(
    'You have changes that are not saved yet.\n\nPress OK to leave without saving, or Cancel to go back and press the green Save button.',
  );
  if (leave) dirty = false;
  return leave;
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', (event) => {
    if (dirty) event.preventDefault();
  });
}

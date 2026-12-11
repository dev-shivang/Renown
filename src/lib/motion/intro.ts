'use client';

import { useSyncExternalStore } from 'react';

/** Tracks whether the opening title card has finished, so the hero can animate in after it. */
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

export function useIntroDone() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => done,
    () => false,
  );
}

export const isIntroDone = () => done;

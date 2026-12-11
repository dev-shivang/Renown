'use client';

import { useSyncExternalStore } from 'react';

interface NetworkInformation extends EventTarget {
  saveData?: boolean;
  effectiveType?: 'slow-2g' | '2g' | '3g' | '4g';
}

const connection = (): NetworkInformation | undefined =>
  typeof navigator === 'undefined' ? undefined : (navigator as Navigator & { connection?: NetworkInformation }).connection;

/** True when the visitor has Data Saver on or a 2G-class connection. */
export function isConstrained(): boolean {
  const c = connection();
  return !!c && (c.saveData === true || c.effectiveType === 'slow-2g' || c.effectiveType === '2g');
}

/**
 * On a constrained network, preview loops stay as posters and only the
 * player (which the visitor asked for) loads video.
 */
export function useConstrainedNetwork(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const c = connection();
      c?.addEventListener('change', onChange);
      return () => c?.removeEventListener('change', onChange);
    },
    isConstrained,
    () => false,
  );
}

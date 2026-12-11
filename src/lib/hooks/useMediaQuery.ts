'use client';

import { useSyncExternalStore } from 'react';

/**
 * Subscribes to a CSS media query. Renders `serverValue` on the server and
 * during hydration, then the real value, so markup always matches.
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';

export const useReducedMotion = () => useMediaQuery(REDUCED_MOTION);
export const useFinePointer = () => useMediaQuery(FINE_POINTER);

/** Non-hook check for use inside effects and event handlers. */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION).matches;
export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia(FINE_POINTER).matches;

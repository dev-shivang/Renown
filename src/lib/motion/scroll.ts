'use client';

import type Lenis from 'lenis';
import { prefersReducedMotion } from '@/lib/hooks/useMediaQuery';

/**
 * Page-wide scroll control. The Lenis instance is owned by
 * <SmoothScrollProvider>; everything else goes through these helpers so it
 * works the same with or without smooth scrolling.
 */
let lenis: Lenis | null = null;
const locks = new Set<string>();

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
  if (lenis && locks.size) lenis.stop();
};

export function scrollToTarget(target: string | HTMLElement, opts: { immediate?: boolean } = {}) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.6, immediate: opts.immediate });
  else el.scrollIntoView({ behavior: opts.immediate || prefersReducedMotion() ? 'auto' : 'smooth' });
}

/** Stop page scrolling while `key` holds a lock (modal, menu, intro). */
export function lockScroll(key: string) {
  locks.add(key);
  lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
}

export function unlockScroll(key: string) {
  locks.delete(key);
  if (locks.size) return;
  lenis?.start();
  document.documentElement.style.overflow = '';
}

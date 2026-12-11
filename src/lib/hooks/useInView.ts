'use client';

import { useEffect, useState, type RefObject } from 'react';

interface Options {
  /** Fraction of the element that must be visible. */
  threshold?: number;
  /** Grow or shrink the viewport, e.g. '100% 0px' to trigger a screen early. */
  rootMargin?: string;
}

/** True while the element is visible (per `threshold` and `rootMargin`). */
export function useInView(ref: RefObject<Element | null>, { threshold = 0, rootMargin = '0px' }: Options = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= threshold * 0.99),
      { threshold: [0, threshold], rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, rootMargin]);

  return inView;
}

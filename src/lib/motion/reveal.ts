'use client';

import type { RefObject } from 'react';
import { gsap, useGSAP } from './gsap';
import { prefersReducedMotion } from '@/lib/hooks/useMediaQuery';

/** Rise-and-fade an element in the first time it scrolls into view. */
export function useReveal(ref: RefObject<HTMLElement | null>, { y = 48, start = 'top 88%' } = {}) {
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      gsap.from(ref.current, {
        y,
        opacity: 0,
        duration: 1.3,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start },
      });
    },
    { scope: ref },
  );
}

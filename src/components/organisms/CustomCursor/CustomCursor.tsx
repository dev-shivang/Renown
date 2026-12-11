'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/motion/gsap';
import { useFinePointer } from '@/lib/hooks/useMediaQuery';
import styles from './CustomCursor.module.css';

/**
 * A trailing dot that grows into a labelled disc over anything with
 * `data-cursor="label"` (play, view, drag). Mouse and trackpad only.
 */
export function CustomCursor() {
  const fine = useFinePointer();
  const el = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const node = el.current;
    if (!fine || !node) return;
    const x = gsap.quickTo(node, 'x', { duration: 0.45, ease: 'power3' });
    const y = gsap.quickTo(node, 'y', { duration: 0.45, ease: 'power3' });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.<HTMLElement>('[data-cursor]');
      setLabel(t?.dataset.cursor ?? '');
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
    };
  }, [fine]);

  if (!fine) return null;
  return (
    <div ref={el} className={`${styles.cursor} ${label ? styles.on : ''}`} aria-hidden="true">
      <i />
      <span>{label}</span>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import type { Testimonial } from '@/types/content';
import { Eyebrow } from '@/components/atoms';
import { prefersReducedMotion } from '@/lib/hooks/useMediaQuery';
import styles from './Testimonials.module.css';

const ROTATE_MS = 7000;

/** One quote at a time, rotating; pauses while hovered or focused. */
export function Testimonials({ eyebrow, items }: { eyebrow: string; items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || items.length < 2 || prefersReducedMotion()) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [held, items.length]);

  if (!items.length) return null;
  const q = items[index];

  return (
    <section
      className={styles.quotes}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="wrap">
        <Eyebrow>{eyebrow}</Eyebrow>
        <figure key={index} className={styles.figure}>
          <blockquote>{q.quote}</blockquote>
          <figcaption>
            <span>{q.attribution}</span>
            {q.placeholder && <span className={styles.placeholder}>Placeholder quote: replace with a real client&apos;s words before launch.</span>}
          </figcaption>
        </figure>
        {items.length > 1 && (
          <div className={styles.dots}>
            {items.map((_, k) => (
              <button key={k} type="button" className={styles.dot} aria-label={`Quote ${k + 1}`} aria-pressed={k === index} onClick={() => setIndex(k)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

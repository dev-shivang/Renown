'use client';

import { useRef } from 'react';
import { Eyebrow } from '@/components/atoms';
import { gsap, useGSAP } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/hooks/useMediaQuery';
import styles from './Manifesto.module.css';

/** A large statement that lights up word by word as you scroll through it. */
export function Manifesto({ eyebrow, text }: { eyebrow: string; text: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 72%', end: 'bottom 50%', scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className={styles.manifesto}>
      <div className="wrap">
        <Eyebrow>{eyebrow}</Eyebrow>
        <p className={styles.text}>
          {text.split(' ').map((w, k) => (
            <span key={k} data-word>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

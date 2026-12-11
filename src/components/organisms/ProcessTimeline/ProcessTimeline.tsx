'use client';

import { useRef } from 'react';
import type { ProcessStep as Step } from '@/types/content';
import { Eyebrow, Heading, Text } from '@/components/atoms';
import { ProcessStep } from '@/components/molecules';
import { gsap, useGSAP } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/hooks/useMediaQuery';
import styles from './ProcessTimeline.module.css';

interface ProcessTimelineProps {
  steps: Step[];
  copy: { eyebrow: string; title: string; body: string };
}

/** Sticky intro beside a timeline whose line fills as you scroll. */
export function ProcessTimeline({ steps, copy }: ProcessTimelineProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to('[data-fill]', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '[data-steps]', start: 'top 60%', end: 'bottom 60%', scrub: true },
      });
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el) =>
        gsap.from(el, { opacity: 0.2, x: 24, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 78%' } }),
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" className={styles.process}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <Heading>{copy.title}</Heading>
          <Text tone="muted" size="lead">
            {copy.body}
          </Text>
        </div>
        <ol className={styles.steps} data-steps>
          <span className={styles.fill} data-fill aria-hidden="true" />
          {steps.map((s) => (
            <ProcessStep key={s.title} step={s} />
          ))}
        </ol>
      </div>
    </section>
  );
}

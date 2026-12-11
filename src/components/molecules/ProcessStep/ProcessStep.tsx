'use client';

import { useRef } from 'react';
import type { ProcessStep as Step } from '@/types/content';
import { Heading } from '@/components/atoms';
import { useInView } from '@/lib/hooks/useInView';
import { drawBts } from '@/lib/scene/bts';
import { useCanvasLoop } from '@/lib/scene/useCanvasLoop';
import styles from './ProcessStep.module.css';

function BtsLoop({ mode }: { mode: Step['bts'] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const visible = useInView(ref, { threshold: 0.2 });
  useCanvasLoop(ref, (x, W, H, t) => drawBts(x, W, H, t, mode), { playing: visible, t0: 2, redrawKey: mode });
  return <canvas ref={ref} className={styles.bts} aria-hidden="true" />;
}

/** One stage of the timeline, with a behind-the-scenes loop. */
export function ProcessStep({ step }: { step: Step }) {
  return (
    <li className={styles.step} data-step>
      <span className={styles.when}>{step.when}</span>
      <Heading as="h3" className={styles.title}>
        {step.title}
      </Heading>
      <p className={styles.body}>{step.body}</p>
      <BtsLoop mode={step.bts} />
      <small className={styles.caption}>Behind the scenes</small>
    </li>
  );
}

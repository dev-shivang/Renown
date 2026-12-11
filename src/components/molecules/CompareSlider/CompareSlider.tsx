'use client';

import { useRef } from 'react';
import type { SceneRef } from '@/types/content';
import { useInView } from '@/lib/hooks/useInView';
import { drawScene, logLook } from '@/lib/scene/scenes';
import { useCanvasLoop } from '@/lib/scene/useCanvasLoop';
import styles from './CompareSlider.module.css';

interface CompareSliderProps {
  scene: SceneRef;
  beforeLabel: string;
  afterLabel: string;
  /** Accessible name for the slider. */
  label: string;
}

/**
 * Before/after split over one moving shot: left of the line is the flat
 * camera file, right is the grade. A transparent range input on top makes it
 * draggable, touch-friendly and keyboard-accessible.
 */
export function CompareSlider({ scene, beforeLabel, afterLabel, label }: CompareSliderProps) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const split = useRef(0.5);
  const visible = useInView(box, { threshold: 0.15 });

  const clock = useCanvasLoop(
    canvas,
    (x, W, H, t) => {
      drawScene(x, W, H, t, scene);
      const s = split.current * W;
      const m = Math.min(W, H);
      x.save();
      x.beginPath();
      x.rect(0, 0, s, H);
      x.clip();
      drawScene(x, W, H, t, scene);
      logLook(x, W, H);
      x.restore();
      // Divider with a round handle and arrows
      x.fillStyle = 'rgba(237,232,224,.95)';
      x.fillRect(s - 1, 0, 2, H);
      x.beginPath();
      x.arc(s, H / 2, m * 0.045, 0, Math.PI * 2);
      x.fill();
      x.strokeStyle = '#0B0B0C';
      x.lineWidth = Math.max(1.5, m * 0.005);
      const a = m * 0.015;
      x.beginPath();
      x.moveTo(s - a * 0.6, H / 2 - a);
      x.lineTo(s - a * 1.6, H / 2);
      x.lineTo(s - a * 0.6, H / 2 + a);
      x.moveTo(s + a * 0.6, H / 2 - a);
      x.lineTo(s + a * 1.6, H / 2);
      x.lineTo(s + a * 0.6, H / 2 + a);
      x.stroke();
    },
    { playing: visible, t0: 3, redrawKey: `${scene.scene}${scene.seed}` },
  );

  return (
    <div ref={box} className={`${styles.box} on-dark`}>
      <canvas ref={canvas} aria-hidden="true" />
      <input
        type="range"
        min={0}
        max={100}
        defaultValue={50}
        data-cursor="drag"
        aria-label={label}
        onInput={(e) => {
          split.current = Number(e.currentTarget.value) / 100;
          clock.current.draw();
        }}
      />
      <span className={`${styles.pill} ${styles.left}`}>{beforeLabel}</span>
      <span className={`${styles.pill} ${styles.right}`}>{afterLabel}</span>
    </div>
  );
}

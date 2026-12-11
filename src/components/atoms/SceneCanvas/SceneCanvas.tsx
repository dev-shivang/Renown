'use client';

import { useRef } from 'react';
import type { SceneRef } from '@/types/content';
import { drawScene } from '@/lib/scene/scenes';
import { useCanvasLoop, type CanvasClock } from '@/lib/scene/useCanvasLoop';

interface SceneCanvasProps {
  scene: SceneRef;
  playing: boolean;
  t0?: number;
  className?: string;
}

/** A generated placeholder loop that fills its box. Decorative. */
export function SceneCanvas({ scene, playing, t0, className }: SceneCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  useCanvasLoop(ref, (x, W, H, t) => drawScene(x, W, H, t, scene), {
    playing,
    t0: t0 ?? (scene.seed % 9) + 1.5,
    redrawKey: `${scene.scene}${scene.seed}`,
  });
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

export type { CanvasClock };

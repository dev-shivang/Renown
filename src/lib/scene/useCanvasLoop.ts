'use client';

import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { prefersReducedMotion } from '@/lib/hooks/useMediaQuery';

export type Paint = (ctx: CanvasRenderingContext2D, W: number, H: number, t: number) => void;

/** Imperative handle for a running canvas loop. */
export interface CanvasClock {
  /** Playback time in seconds. */
  t: number;
  /** Smoothed offset added to `t` (scroll scrubbing eases toward `target`). */
  off: number;
  target: number | null;
  /** Repaint the current frame now. */
  draw: () => void;
}

/* One requestAnimationFrame loop shared by every canvas on the page. */
const active = new Set<(now: number) => void>();
let running = false;
function tick(now: number) {
  active.forEach((f) => f(now / 1000));
  if (active.size) requestAnimationFrame(tick);
  else running = false;
}
function start() {
  if (running) return;
  running = true;
  requestAnimationFrame(tick);
}

interface Options {
  playing: boolean;
  /** Starting time, so neighbouring canvases are not in sync. */
  t0?: number;
  /** Repaint when this changes while paused. */
  redrawKey?: unknown;
  /** Called every frame with the current time. */
  onFrame?: (t: number) => void;
}

/**
 * Sizes a canvas to its box (capped at 1.5x DPR), paints it and, while
 * `playing`, animates it on the shared loop. Reduced motion shows one still frame.
 */
export function useCanvasLoop(ref: RefObject<HTMLCanvasElement | null>, paint: Paint, { playing, t0 = 0, redrawKey, onFrame }: Options) {
  const clock = useRef<CanvasClock>({ t: t0, off: 0, target: null, draw: () => {} });
  const paintRef = useRef(paint);
  const frameRef = useRef(onFrame);

  useLayoutEffect(() => {
    paintRef.current = paint;
    frameRef.current = onFrame;
  });

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const c = clock.current;
    c.draw = () => {
      if (cv.width) paintRef.current(ctx, cv.width, cv.height, c.t + c.off);
    };
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (!w || !h) return;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      c.draw();
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    size();
    return () => ro.disconnect();
  }, [ref]);

  useEffect(() => {
    clock.current.draw();
  }, [redrawKey]);

  useEffect(() => {
    if (!playing || prefersReducedMotion()) return;
    const c = clock.current;
    let last: number | null = null;
    const frame = (now: number) => {
      const dt = last != null ? Math.min(now - last, 0.1) : 0;
      last = now;
      c.t += dt;
      if (c.target != null) c.off += (c.target - c.off) * (1 - Math.exp(-dt * 3.2));
      c.draw();
      frameRef.current?.(c.t + c.off);
    };
    active.add(frame);
    start();
    return () => {
      active.delete(frame);
    };
  }, [playing]);

  return clock;
}

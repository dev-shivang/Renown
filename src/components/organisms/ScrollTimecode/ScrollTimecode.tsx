'use client';

import { useEffect, useRef } from 'react';
import { RecDot, Timecode } from '@/components/atoms';
import { clamp, timecode } from '@/lib/format';
import styles from './ScrollTimecode.module.css';

/** Treat the whole page as a reel of this length: scrolling moves the playhead. */
const PAGE_RUNTIME = 150;

/** Recorder-style timecode and progress bar along the bottom edge. */
export function ScrollTimecode() {
  const tc = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
      if (tc.current) tc.current.textContent = timecode(p * PAGE_RUNTIME);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className={styles.hud} aria-hidden="true">
      <RecDot />
      <Timecode ref={tc}>{timecode(0)}</Timecode>
      <span className={styles.track}>
        <i ref={bar} />
      </span>
      <Timecode>{timecode(PAGE_RUNTIME)}</Timecode>
    </div>
  );
}

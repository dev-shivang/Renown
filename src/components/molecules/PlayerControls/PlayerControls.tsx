'use client';

import { useImperativeHandle, useRef, type ReactNode, type Ref } from 'react';
import { IconButton, Range, Timecode } from '@/components/atoms';
import { timecode } from '@/lib/format';
import styles from './PlayerControls.module.css';

export interface PlayerControlsHandle {
  /** Update the playhead without re-rendering (called every frame). */
  setTime: (t: number) => void;
}

interface PlayerControlsProps {
  playing: boolean;
  duration: number;
  onToggle: () => void;
  onSeek: (t: number) => void;
  /** Extra buttons at the end (mute, full screen). */
  children?: ReactNode;
  ref?: Ref<PlayerControlsHandle>;
}

/** Play/pause, running timecode, scrubber and total length. */
export function PlayerControls({ playing, duration, onToggle, onSeek, children, ref }: PlayerControlsProps) {
  const tc = useRef<HTMLSpanElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const scrubbing = useRef(false);

  useImperativeHandle(ref, () => ({
    setTime(t) {
      if (tc.current) tc.current.textContent = timecode(t);
      if (range.current && !scrubbing.current) range.current.value = String(t);
    },
  }));

  return (
    <div className={styles.controls}>
      <IconButton icon={playing ? 'pause' : 'play'} label={playing ? 'Pause' : 'Play'} tip="top" tipAlign="start" onClick={onToggle} />
      <Timecode ref={tc}>{timecode(0)}</Timecode>
      <Range
        ref={range}
        className={styles.range}
        min={0}
        max={duration || 1}
        step={0.04}
        defaultValue={0}
        aria-label="Scrub through the video"
        onPointerDown={() => (scrubbing.current = true)}
        onPointerUp={() => (scrubbing.current = false)}
        onInput={(e) => {
          const t = Number(e.currentTarget.value);
          if (tc.current) tc.current.textContent = timecode(t);
          onSeek(t);
        }}
      />
      <Timecode>{timecode(duration)}</Timecode>
      {children}
    </div>
  );
}

'use client';

import { useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type Ref } from 'react';
import type { Media } from '@/types/content';
import { attachStream, hasPlayableMedia } from '@/lib/video/attachStream';
import { useCanvasLoop, type Paint } from '@/lib/scene/useCanvasLoop';
import styles from './PlayerStage.module.css';

export interface PlayerStageHandle {
  seek: (t: number) => void;
}

interface PlayerStageProps {
  /** Full-quality footage. Without a stream or MP4, `paint` is shown instead. */
  media?: Media;
  /** Placeholder renderer, used when there is no real footage. */
  paint: Paint;
  duration: number;
  playing: boolean;
  muted?: boolean;
  /** Width / height, e.g. 16/9. The box is sized before anything loads. */
  ratio: number;
  /** Called every frame while playing with the current time. */
  onTime: (t: number) => void;
  /** Real duration once the stream reports it. */
  onDuration?: (d: number) => void;
  /** The browser refused to start playback (e.g. autoplay with sound). */
  onBlocked?: () => void;
  onClick?: () => void;
  cursor?: string;
  ref?: Ref<PlayerStageHandle>;
}

function VideoSurface({
  media,
  playing,
  muted,
  onTime,
  onDuration,
  onBlocked,
  handleRef,
}: Pick<PlayerStageProps, 'playing' | 'muted' | 'onTime' | 'onDuration' | 'onBlocked'> & {
  media: Media;
  handleRef: React.RefObject<PlayerStageHandle | null>;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const cb = useRef({ onTime, onDuration, onBlocked });
  useEffect(() => {
    cb.current = { onTime, onDuration, onBlocked };
  });

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let cleanup = () => {};
    let cancelled = false;
    attachStream(v, media).then((c) => {
      if (cancelled) c();
      else cleanup = c;
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [media]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (!playing) {
      v.pause();
      return;
    }
    v.play()?.catch(() => cb.current.onBlocked?.());
    let raf = 0;
    const loop = () => {
      cb.current.onTime(v.currentTime);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // Re-run on `muted` so a play refused with sound is retried muted.
  }, [playing, muted]);

  useImperativeHandle(handleRef, () => ({
    seek(t) {
      if (video.current) video.current.currentTime = t;
    },
  }));

  return (
    <video
      ref={video}
      className={`${styles.layer} ${styles.video} ${ready ? styles.ready : ''}`}
      poster={media.poster}
      muted={muted}
      playsInline
      loop
      onPlaying={() => setReady(true)}
      onLoadedMetadata={(e) => cb.current.onDuration?.(e.currentTarget.duration)}
    >
      {media.captions && <track kind="captions" src={media.captions} srcLang="en" label="English" default />}
    </video>
  );
}

function SceneSurface({
  paint,
  playing,
  duration,
  onTime,
  handleRef,
}: Pick<PlayerStageProps, 'paint' | 'playing' | 'duration' | 'onTime'> & {
  handleRef: React.RefObject<PlayerStageHandle | null>;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const clock = useCanvasLoop(canvas, (x, W, H, t) => paint(x, W, H, t % duration), {
    playing,
    t0: 0,
    onFrame: (t) => onTime(t % duration),
  });
  useImperativeHandle(handleRef, () => ({
    seek(t) {
      clock.current.t = t;
      clock.current.draw();
    },
  }));
  return <canvas ref={canvas} className={styles.layer} aria-hidden="true" />;
}

/** The video area of the full-screen player, sized to the video's aspect ratio. */
export function PlayerStage({ media, paint, duration, playing, muted, ratio, onTime, onDuration, onBlocked, onClick, cursor, ref }: PlayerStageProps) {
  const inner = useRef<PlayerStageHandle>(null);
  useImperativeHandle(ref, () => ({ seek: (t) => inner.current?.seek(t) }));

  return (
    <div
      className={styles.stage}
      style={{ '--r': ratio, aspectRatio: String(ratio) } as CSSProperties}
      onClick={onClick}
      data-cursor={cursor}
    >
      {hasPlayableMedia(media) ? (
        <VideoSurface
          media={media}
          playing={playing}
          muted={muted}
          onTime={onTime}
          onDuration={onDuration}
          onBlocked={onBlocked}
          handleRef={inner}
        />
      ) : (
        <SceneSurface paint={paint} playing={playing} duration={duration} onTime={onTime} handleRef={inner} />
      )}
    </div>
  );
}

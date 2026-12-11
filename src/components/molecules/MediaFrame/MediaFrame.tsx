'use client';

import { useEffect, useRef, useState } from 'react';
import type { Media, SceneRef } from '@/types/content';
import { SceneCanvas } from '@/components/atoms';
import { useInView } from '@/lib/hooks/useInView';
import { useReducedMotion } from '@/lib/hooks/useMediaQuery';
import { useConstrainedNetwork } from '@/lib/video/network';
import { releasePlay, requestPlay } from '@/lib/video/manager';
import styles from './MediaFrame.module.css';

interface MediaFrameProps {
  /** Real footage. Without it the placeholder scene plays. */
  media?: Media;
  scene: SceneRef;
  /** Should the preview be playing right now (hovered, in view, on screen)? */
  active: boolean;
  /** Above the fold: load at once and fetch the poster at high priority. */
  priority?: boolean;
  fit?: 'cover' | 'contain';
  /** Previews are muted; the hero unmutes its reel when sound is turned on. */
  muted?: boolean;
  /** Playback position of the preview, e.g. to follow showreel chapters. */
  onTimeUpdate?: (t: number) => void;
  className?: string;
}

/**
 * The one place a preview loop is shown. It keeps the page light:
 * 1. the poster (or blurred placeholder) paints first, in a fixed box, so nothing shifts;
 * 2. preview sources attach only within about a screen of the viewport;
 * 3. it plays only while `active`, at most two at a time across the page;
 * 4. the video fades in on its first real frame, so there is never a spinner;
 * 5. far off-screen it lets go of its buffer.
 * Data Saver, 2G and reduced motion keep the poster.
 */
export function MediaFrame({
  media,
  scene,
  active,
  priority = false,
  fit = 'cover',
  muted = true,
  onTimeUpdate,
  className,
}: MediaFrameProps) {
  const root = useRef<HTMLSpanElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const near = useInView(root, { rootMargin: '100% 0px' });
  const constrained = useConstrainedNetwork();
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  const hasPreview = !!media?.preview?.length;
  const armed = hasPreview && !constrained && !reduced && (priority || near);
  const wasArmed = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (armed) {
      wasArmed.current = true;
      if (active) requestPlay(v);
      else releasePlay(v);
    } else if (wasArmed.current) {
      // Sources were just removed: reload to drop the buffered data.
      wasArmed.current = false;
      releasePlay(v);
      v.load();
    }
  }, [armed, active]);

  useEffect(() => {
    const v = video.current;
    return () => {
      if (v) releasePlay(v);
    };
  }, []);

  const showScene = !media?.poster && !(hasPreview && ready);

  return (
    <span ref={root} className={[styles.frame, styles[fit], className].filter(Boolean).join(' ')}>
      {showScene && <SceneCanvas scene={scene} playing={active && near} className={styles.layer} />}

      {media?.poster && (
        // Posters are pre-encoded by the video host at display size (AVIF/WebP).
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={media.poster}
          alt=""
          className={styles.layer}
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          style={media.blurDataURL ? { backgroundImage: `url(${media.blurDataURL})`, backgroundSize: 'cover' } : undefined}
        />
      )}

      {hasPreview && (
        <video
          ref={video}
          className={[styles.layer, styles.video, ready && styles.ready].filter(Boolean).join(' ')}
          muted={muted}
          loop
          playsInline
          disablePictureInPicture
          preload={armed ? 'auto' : 'none'}
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          onEmptied={() => setReady(false)}
          onTimeUpdate={onTimeUpdate && ((e) => onTimeUpdate(e.currentTarget.currentTime))}
        >
          {armed && media.preview!.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
        </video>
      )}
    </span>
  );
}

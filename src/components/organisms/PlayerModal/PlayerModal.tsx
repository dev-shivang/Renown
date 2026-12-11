'use client';

import { useImperativeHandle, useLayoutEffect, useRef, useState, type KeyboardEvent, type Ref } from 'react';
import type { Aspect, Industry, Media, Project, Showreel } from '@/types/content';
import { Button, Heading, IconButton, TagList, Text, Timecode } from '@/components/atoms';
import { PlayerControls, PlayerStage, type PlayerControlsHandle, type PlayerStageHandle } from '@/components/molecules';
import { gsap } from '@/lib/motion/gsap';
import { DEFAULT_AMBIENT } from '@/lib/motion/ambient';
import { lockScroll, unlockScroll } from '@/lib/motion/scroll';
import { prefersReducedMotion } from '@/lib/hooks/useMediaQuery';
import { mmss, pad2 } from '@/lib/format';
import { drawReel, drawScene } from '@/lib/scene/scenes';
import { industrySceneRef, projectSceneRef } from '@/lib/scene/refs';
import type { Paint } from '@/lib/scene/useCanvasLoop';
import { pauseAll } from '@/lib/video/manager';
import { hasPlayableMedia } from '@/lib/video/attachStream';
import { REEL_ID, shareUrl, usePlayer } from '@/lib/player/PlayerContext';
import styles from './PlayerModal.module.css';

interface Playable {
  id: string;
  title: string;
  byline: string;
  label: string;
  tint: string;
  durationSec: number;
  aspect: Aspect;
  deliverables: string[];
  summary: string;
  media?: Media;
  paint: Paint;
}

interface PlayerModalProps {
  projects: Project[];
  industryById: Record<string, Industry>;
  featured: Industry[];
  showreel: Showreel;
  studioName: string;
}

const ratioOf = (a: Aspect) => {
  const [w, h] = a.split(':').map(Number);
  return w / h;
};

function useResolve({ projects, industryById, featured, showreel, studioName }: PlayerModalProps) {
  return (id: string): Playable | null => {
    if (id === REEL_ID) {
      const refs = featured.map((i) => industrySceneRef(i));
      return {
        id,
        title: showreel.title,
        byline: `${studioName}, ${showreel.title.match(/\d{4}/)?.[0] ?? ''}`.replace(/, $/, ''),
        label: 'Showreel',
        tint: DEFAULT_AMBIENT,
        durationSec: showreel.durationSec,
        aspect: '16:9',
        deliverables: ['Brand videos', 'Product videos', 'Cutdowns', 'Vertical reels'],
        summary: 'Brands that refused to look ordinary, cut together.',
        media: showreel.media,
        paint: (x, W, H, t) => drawReel(x, W, H, t, refs),
      };
    }
    const p = projects.find((q) => q.slug === id);
    if (!p) return null;
    const industry = industryById[p.industry];
    const ref = projectSceneRef(p);
    return {
      id,
      title: p.title,
      byline: `${p.client}, ${p.year}`,
      label: industry?.label ?? '',
      tint: industry?.tint ?? DEFAULT_AMBIENT,
      durationSec: p.durationSec,
      aspect: p.aspect,
      deliverables: p.deliverables,
      summary: p.summary,
      media: p.media,
      paint: (x, W, H, t) => drawScene(x, W, H, t, ref),
    };
  };
}

/** Full-screen player for the open video (see PlayerContext). */
export function PlayerModal(props: PlayerModalProps) {
  const { state } = usePlayer();
  if (!state) return null;
  return <PlayerDialog {...props} />;
}

function PlayerDialog(props: PlayerModalProps) {
  const { state, setIndex, close } = usePlayer();
  const resolve = useResolve(props);
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const body = useRef<BodyHandle>(null);
  const busy = useRef(false);

  const { ids, index } = state!;
  const item = resolve(ids[index]);
  const animate = () => !prefersReducedMotion();
  const tintOf = (i: number) => resolve(ids[i])?.tint ?? DEFAULT_AMBIENT;

  // Open: tinted wipe up, then reveal. Restores focus and scroll on close.
  useLayoutEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    lockScroll('player');
    pauseAll();
    root.current?.focus();
    if (animate() && wipe.current && root.current && inner.current) {
      wipe.current.style.background = tintOf(index);
      gsap
        .timeline()
        .set(root.current, { backgroundColor: 'rgba(5,5,6,0)' })
        .set(inner.current, { opacity: 0 })
        .fromTo(wipe.current, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.5, ease: 'expo.in' })
        .set(root.current, { backgroundColor: '#050506' })
        .set(inner.current, { opacity: 1 })
        .to(wipe.current, { scaleY: 0, transformOrigin: '50% 0%', duration: 0.8, ease: 'expo.out' });
    }
    return () => {
      unlockScroll('player');
      back?.focus?.({ preventScroll: true });
    };
    // Runs once per opening; later steps animate in `step`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dismiss = () => {
    if (busy.current) return;
    if (!animate() || !wipe.current) return close();
    busy.current = true;
    wipe.current.style.background = tintOf(index);
    gsap
      .timeline({ onComplete: close })
      .fromTo(wipe.current, { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 0.45, ease: 'expo.in' })
      .set(inner.current, { opacity: 0 })
      .set(root.current, { backgroundColor: 'rgba(5,5,6,0)' })
      .to(wipe.current, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.6, ease: 'expo.out' });
  };

  const step = (d: 1 | -1) => {
    if (busy.current || ids.length < 2) return;
    const next = (index + d + ids.length) % ids.length;
    if (!animate() || !wipe.current) return setIndex(next);
    busy.current = true;
    wipe.current.style.background = tintOf(next);
    gsap
      .timeline({ onComplete: () => void (busy.current = false) })
      .fromTo(wipe.current, { scaleY: 0, transformOrigin: d > 0 ? '50% 100%' : '50% 0%' }, { scaleY: 1, duration: 0.35, ease: 'expo.in' })
      .call(() => setIndex(next))
      .to(wipe.current, { scaleY: 0, transformOrigin: d > 0 ? '50% 0%' : '50% 100%', duration: 0.55, ease: 'expo.out' });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (e.key === 'Escape') return dismiss();
    if (target.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === ' ' && target === root.current) {
      e.preventDefault();
      body.current?.toggle();
    }
  };

  if (!item) return null;

  return (
    <div
      ref={root}
      className={`${styles.player} on-dark`}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      tabIndex={-1}
      onKeyDown={onKey}
      data-lenis-prevent
    >
      <div ref={wipe} className={styles.wipe} aria-hidden="true" />
      <div ref={inner} className={styles.inner}>
        <div className={styles.top}>
          <Timecode>
            {pad2(index + 1)} / {pad2(ids.length)}  {item.label}
          </Timecode>
          <div className={styles.row}>
            {ids.length > 1 && (
              <>
                <IconButton icon="prev" label="Previous video" onClick={() => step(-1)} />
                <IconButton icon="next" label="Next video" onClick={() => step(1)} />
              </>
            )}
            <Button onClick={dismiss}>Close</Button>
          </div>
        </div>
        <PlayerBody key={item.id} item={item} ref={body} />
      </div>
    </div>
  );
}

interface BodyHandle {
  toggle: () => void;
}

function PlayerBody({ item, ref }: { item: Playable; ref: Ref<BodyHandle> }) {
  const stage = useRef<PlayerStageHandle>(null);
  const controls = useRef<PlayerControlsHandle>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [duration, setDuration] = useState(item.durationSec);
  const [copied, setCopied] = useState('');
  const real = hasPlayableMedia(item.media);
  const ratio = ratioOf(item.aspect);

  useImperativeHandle(ref, () => ({ toggle: () => setPlaying((p) => !p) }));

  const copy = async () => {
    const url = shareUrl(item.id);
    try {
      await navigator.clipboard.writeText(url);
      setCopied('Link copied');
    } catch {
      setCopied(`Copying is blocked here. Share this address: ${url}`);
    }
  };

  return (
    <>
      <PlayerStage
        ref={stage}
        media={item.media}
        paint={item.paint}
        duration={duration}
        playing={playing}
        muted={muted}
        ratio={ratio}
        cursor={playing ? 'pause' : 'play'}
        onClick={() => setPlaying((p) => !p)}
        onTime={(t) => controls.current?.setTime(t)}
        onDuration={(d) => Number.isFinite(d) && d > 0 && setDuration(d)}
        onBlocked={() => setMuted(true)}
      />
      <div className={styles.controls} style={{ '--r': ratio } as React.CSSProperties}>
        <PlayerControls
          ref={controls}
          playing={playing}
          duration={duration}
          onToggle={() => setPlaying((p) => !p)}
          onSeek={(t) => stage.current?.seek(t)}
        >
          {real && <IconButton icon={muted ? 'mute' : 'sound'} label={muted ? 'Unmute' : 'Mute'} tip="top" tipAlign="end" onClick={() => setMuted((m) => !m)} />}
        </PlayerControls>
      </div>
      <div className={styles.info}>
        <div>
          <Heading size="title" className={styles.title}>
            {item.title}
          </Heading>
          <Text tone="muted">
            {item.byline}. {mmss(duration)} in {item.aspect}.
          </Text>
        </div>
        <div className={styles.side}>
          <Text>{item.summary}</Text>
          <TagList items={item.deliverables} />
          <div className={styles.row}>
            <Button icon="link" onClick={copy}>
              Copy link to this video
            </Button>
          </div>
          {copied && (
            <Text tone="accent" size="small" role="status">
              {copied}
            </Text>
          )}
        </div>
      </div>
    </>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/types/content';
import { Icon, Timecode } from '@/components/atoms';
import { MediaFrame } from '../MediaFrame/MediaFrame';
import { useInView } from '@/lib/hooks/useInView';
import { useFinePointer } from '@/lib/hooks/useMediaQuery';
import { mmss } from '@/lib/format';
import { projectSceneRef } from '@/lib/scene/refs';
import { prefetchMedia } from '@/lib/video/prefetch';
import styles from './ProjectCard.module.css';

/** Layout slot in the editorial grid: wide, narrow, third or full. */
export type CardSize = 'wide' | 'narrow' | 'third' | 'full';

interface ProjectCardProps {
  project: Project;
  industryLabel: string;
  size: CardSize;
  onOpen: () => void;
}

const HOVER_INTENT_MS = 150;

/**
 * A video in the grid. With a mouse, the preview plays after a short hover
 * (so sweeping across the grid doesn't start a dozen videos) and the full
 * stream is warmed. On touch, it plays while mostly on screen.
 */
export function ProjectCard({ project, industryLabel, size, onOpen }: ProjectCardProps) {
  const el = useRef<HTMLButtonElement>(null);
  const fine = useFinePointer();
  const onScreen = useInView(el, { threshold: 0.6 });
  const [hovered, setHovered] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const enter = () => {
    prefetchMedia(project.media);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setHovered(true), HOVER_INTENT_MS);
  };
  const leave = () => {
    window.clearTimeout(timer.current);
    setHovered(false);
  };

  return (
    <button
      ref={el}
      type="button"
      className={`${styles.card} ${styles[size]}`}
      data-cursor="play"
      onPointerEnter={enter}
      onPointerLeave={leave}
      onFocus={enter}
      onBlur={leave}
      onClick={onOpen}
      aria-label={`Play ${project.title} for ${project.client}`}
    >
      <span className={`${styles.media} on-dark`}>
        <MediaFrame media={project.media} scene={projectSceneRef(project)} active={fine ? hovered : onScreen} className={styles.frame} />
        <span className={styles.tag}>
          <Timecode>{mmss(project.durationSec)}</Timecode>
          <span>{project.aspect}</span>
        </span>
        <span className={styles.play} aria-hidden="true">
          <Icon name="play" size={20} />
        </span>
      </span>
      <span className={styles.meta}>
        <span className={styles.title}>{project.title}</span>
        <span className={styles.client}>
          {project.client}, {industryLabel.toLowerCase()}
        </span>
        <span className={styles.year}>{project.year}</span>
      </span>
    </button>
  );
}

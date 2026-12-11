'use client';

import { useRef, useState, type CSSProperties } from 'react';
import type { Industry, Project, Showreel } from '@/types/content';
import { Button, Heading, Text } from '@/components/atoms';
import { MediaFrame, NowShowing, SoundToggle } from '@/components/molecules';
import { gsap, useGSAP } from '@/lib/motion/gsap';
import { useIntroDone } from '@/lib/motion/intro';
import { useInView } from '@/lib/hooks/useInView';
import { prefersReducedMotion } from '@/lib/hooks/useMediaQuery';
import { drawReel, REEL_SEGMENT, reelIndexAt } from '@/lib/scene/scenes';
import { industrySceneRef } from '@/lib/scene/refs';
import { useCanvasLoop } from '@/lib/scene/useCanvasLoop';
import { ambientSoundOff, ambientSoundOn, setAmbientChord } from '@/lib/audio/ambient';
import { usePlayer } from '@/lib/player/PlayerContext';
import styles from './HeroReel.module.css';

interface HeroReelProps {
  showreel: Showreel;
  /** Industries cut into the placeholder reel, in order. */
  featured: Industry[];
  projects: Project[];
  industryById: Record<string, Industry>;
  copy: { titleLines: readonly string[]; titleEmphasis: string; body: string; cue: string };
}

/**
 * Sticky full-screen showreel. With real footage it plays the showreel loop
 * and follows its chapters. Without, it cuts between the featured industries'
 * placeholder scenes, and scrolling scrubs through them (eased per frame, so
 * the wheel never jerks it). Letterbox bars open as you scroll in.
 */
export function HeroReel({ showreel, featured, projects, industryById, copy }: HeroReelProps) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const visible = useInView(section, { threshold: 0.01 });
  const introDone = useIntroDone();
  const { openReel } = usePlayer();

  const realReel = !!showreel.media?.preview?.length;
  const [index, setIndex] = useState(0);
  const [industryId, setIndustryId] = useState(featured[0]?.id);
  const [chapterProject, setChapterProject] = useState<string | undefined>(showreel.chapters?.[0]?.project);
  const [sound, setSound] = useState(false);

  const refs = featured.map((i) => industrySceneRef(i));
  const clock = useCanvasLoop(canvas, (x, W, H, t) => (realReel ? undefined : drawReel(x, W, H, t, refs)), {
    playing: visible && !realReel,
    t0: 0.4,
    onFrame: (t) => {
      const n = reelIndexAt(t, featured.length);
      if (n !== index) {
        setIndex(n);
        setIndustryId(featured[n].id);
        setAmbientChord(n);
      }
    },
  });

  const onReelTime = (t: number) => {
    const ch = showreel.chapters?.findLast((c) => c.at <= t);
    if (ch && ch.industry !== industryId) {
      setIndustryId(ch.industry);
      setChapterProject(ch.project);
    }
  };

  // Scroll: open the letterbox, settle the zoom, fade the copy, scrub the placeholder reel.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            onUpdate: (s) => {
              if (!realReel) clock.current.target = s.progress * featured.length * REEL_SEGMENT;
            },
          },
        })
        .to('[data-lb]', { scaleY: 0, ease: 'none', duration: 1 }, 0)
        .fromTo('[data-media]', { scale: 1.1 }, { scale: 1, ease: 'none', duration: 1 }, 0)
        .to('[data-copy]', { y: -90, opacity: 0, ease: 'none', duration: 0.22 }, 0.03)
        .to('[data-cue]', { opacity: 0, duration: 0.1 }, 0);
    },
    { scope: section },
  );

  // Title lines rise in once the intro has opened.
  useGSAP(
    () => {
      if (!introDone || prefersReducedMotion()) return;
      gsap.from('[data-line] > span', { yPercent: 130, duration: 1.5, stagger: 0.12, ease: 'expo.out' });
      gsap.from('[data-side] > *', { opacity: 0, y: 24, duration: 1.2, stagger: 0.1, delay: 0.5, ease: 'expo.out' });
    },
    { scope: section, dependencies: [introDone] },
  );

  const toggleSound = () => {
    if (realReel) return setSound((s) => !s);
    if (sound) {
      ambientSoundOff();
      setSound(false);
    } else {
      setSound(ambientSoundOn());
    }
  };

  const industry = industryById[industryId] ?? featured[0];
  const project = chapterProject && realReel ? projects.find((p) => p.slug === chapterProject) : projects.find((p) => p.industry === industry.id);
  const segments = realReel ? 2 : featured.length;

  return (
    <section ref={section} id="top" className={`${styles.hero} on-dark`} style={{ '--n': segments } as CSSProperties}>
      <div className={styles.sticky}>
        <div className={styles.media} data-media>
          {realReel ? (
            <MediaFrame
              media={showreel.media}
              scene={refs[0]}
              active={visible}
              priority
              muted={!sound}
              onTimeUpdate={showreel.chapters ? onReelTime : undefined}
            />
          ) : (
            <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
          )}
        </div>
        <div className={styles.shade} />
        <div className={`${styles.lb} ${styles.top}`} data-lb />
        <div className={`${styles.lb} ${styles.bottom}`} data-lb />

        <NowShowing
          className={`${styles.now} wrap`}
          industry={industry.label}
          detail={project ? `${project.title} for ${project.client}` : undefined}
          cue={copy.cue}
        />

        <div className={`${styles.copy} wrap`} data-copy>
          <Heading as="h1" size="display" className={styles.title}>
            {copy.titleLines.map((line, k) => (
              <span key={k} className={styles.line} data-line>
                <span>
                  {line}
                  {k === copy.titleLines.length - 1 && (
                    <>
                      {' '}
                      <em>{copy.titleEmphasis}</em>
                    </>
                  )}
                </span>
              </span>
            ))}
          </Heading>
          <div className={styles.side} data-side>
            <Text>{copy.body}</Text>
            <div className={styles.actions}>
              <Button variant="solid" icon="play" cursor="play" onClick={openReel}>
                Watch the reel
              </Button>
              <SoundToggle on={sound} onToggle={toggleSound} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

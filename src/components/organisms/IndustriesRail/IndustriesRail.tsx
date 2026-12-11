'use client';

import { useRef } from 'react';
import type { Industry } from '@/types/content';
import { Eyebrow, Heading, Text } from '@/components/atoms';
import { IndustryPanel, PanelCard } from '@/components/molecules';
import { gsap, useGSAP } from '@/lib/motion/gsap';
import { resetAmbient, setAmbient } from '@/lib/motion/ambient';
import { scrollToTarget } from '@/lib/motion/scroll';
import { prefersReducedMotion } from '@/lib/hooks/useMediaQuery';
import { useWorkFilter } from '@/lib/work/WorkFilterContext';
import styles from './IndustriesRail.module.css';

interface IndustriesRailProps {
  industries: Industry[];
  /** Number of videos per industry id. */
  counts: Record<string, number>;
  copy: {
    eyebrow: string;
    title: string;
    body: string;
    next: { eyebrow: string; title: string; body: string; cta: string };
  };
}

/**
 * On wide screens the section pins and vertical scrolling slides the panels
 * sideways, with the page glow taking each industry's tint. On narrow
 * screens the panels simply stack.
 */
export function IndustriesRail({ industries, counts, copy }: IndustriesRailProps) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const { showIndustry } = useWorkFilter();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const el = track.current!;
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);
        gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            // Refreshes can fire this after leaving; only tint while pinned.
            onUpdate: (s) =>
              s.isActive
                ? setAmbient(industries[Math.min(industries.length - 1, Math.round(s.progress * industries.length))].tint)
                : resetAmbient(),
            onLeave: resetAmbient,
            onLeaveBack: resetAmbient,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section ref={section} id="industries" className={styles.rail} aria-labelledby="industries-title">
      <div ref={track} className={styles.track}>
        <div className={styles.intro}>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <Heading id="industries-title">{copy.title}</Heading>
          <Text tone="muted" size="lead">
            {copy.body}
          </Text>
        </div>
        {industries.map((i) => (
          <IndustryPanel key={i.id} industry={i} videoCount={counts[i.id] ?? 0} onShow={() => showIndustry(i.id)} />
        ))}
        <PanelCard
          {...copy.next}
          href="#contact"
          onCta={(e) => {
            e.preventDefault();
            scrollToTarget('#contact');
          }}
        />
      </div>
    </section>
  );
}

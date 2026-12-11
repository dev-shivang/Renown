'use client';

import { useEffect, useRef, useState } from 'react';
import type { Industry, Project } from '@/types/content';
import { Button, Eyebrow } from '@/components/atoms';
import { FilterBar, ProjectCard, SectionHeader, type CardSize } from '@/components/molecules';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion/gsap';
import { DEFAULT_AMBIENT, setAmbientBase } from '@/lib/motion/ambient';
import { prefersReducedMotion } from '@/lib/hooks/useMediaQuery';
import { usePlayer } from '@/lib/player/PlayerContext';
import { ALL, useWorkFilter } from '@/lib/work/WorkFilterContext';
import styles from './WorkGrid.module.css';

const PAGE = 6;

/**
 * Editorial rhythm for any number of cards: wide + narrow, three thirds,
 * one full-width, repeat. A lone leftover card goes full width.
 */
export function layoutFor(count: number): CardSize[] {
  const rows: CardSize[][] = [['wide', 'narrow'], ['third', 'third', 'third'], ['full']];
  const out: CardSize[] = [];
  let k = 0;
  while (out.length < count) {
    let row = rows[k++ % rows.length];
    const left = count - out.length;
    if (left < row.length) row = left === 1 ? ['full'] : ['wide', 'narrow'];
    out.push(...row);
  }
  return out.slice(0, count);
}

interface WorkGridProps {
  projects: Project[];
  industries: Industry[];
  industryById: Record<string, Industry>;
  copy: { eyebrow: string; title: string; note: string };
}

/** Filterable grid of every video, six at a time. */
export function WorkGrid({ projects, industries, industryById, copy }: WorkGridProps) {
  const { filter, setFilter } = useWorkFilter();
  const { open } = usePlayer();
  const [limit, setLimit] = useState({ filter, count: PAGE });
  const grid = useRef<HTMLDivElement>(null);
  const animated = useRef({ filter, count: 0 });

  const list = filter === ALL ? projects : projects.filter((p) => p.industry === filter);
  const shown = Math.min(limit.filter === filter ? limit.count : PAGE, list.length);
  const sizes = layoutFor(shown);

  useEffect(() => {
    setAmbientBase(filter === ALL ? DEFAULT_AMBIENT : (industryById[filter]?.tint ?? DEFAULT_AMBIENT));
  }, [filter, industryById]);

  // Animate in only the cards that just appeared (all of them after a filter change).
  useGSAP(
    () => {
      const el = grid.current;
      if (!el) return;
      if (animated.current.filter !== filter) animated.current = { filter, count: 0 };
      const fresh = Array.from(el.children).slice(animated.current.count);
      animated.current.count = el.children.length;
      if (fresh.length && !prefersReducedMotion()) {
        gsap.fromTo(
          fresh,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.1, stagger: 0.07, ease: 'expo.out', clearProps: 'transform,opacity' },
        );
      }
      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { dependencies: [filter, shown], scope: grid },
  );

  const counts = Object.fromEntries(industries.map((i) => [i.id, projects.filter((p) => p.industry === i.id).length]));
  const options = [
    { id: ALL, label: 'All work', count: projects.length },
    ...industries.filter((i) => counts[i.id] > 0).map((i) => ({ id: i.id, label: i.label, count: counts[i.id] })),
  ];
  const ids = list.map((p) => p.slug);

  return (
    <section id="work" className={styles.work}>
      <div className="wrap">
        <SectionHeader
          eyebrow={copy.eyebrow}
          title={copy.title}
          aside={`${projects.length} videos across ${industries.length} industries and counting. Hover to preview, click to watch. Every one was made to sell something.`}
        />
        <FilterBar className={styles.filters} label="Filter videos by industry" options={options} value={filter} onChange={setFilter} />

        <div ref={grid} className={styles.grid}>
          {list.slice(0, shown).map((p, k) => (
            <ProjectCard
              key={p.slug}
              project={p}
              industryLabel={industryById[p.industry]?.label ?? ''}
              size={sizes[k]}
              onOpen={() => open(ids, k)}
            />
          ))}
        </div>

        {shown < list.length && (
          <div className={styles.more}>
            <Button onClick={() => setLimit({ filter, count: shown + PAGE })}>Show more videos ({list.length - shown})</Button>
          </div>
        )}

        <Eyebrow className={styles.note}>{copy.note}</Eyebrow>
      </div>
    </section>
  );
}

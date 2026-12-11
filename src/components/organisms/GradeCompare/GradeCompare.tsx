'use client';

import { useState } from 'react';
import type { Industry } from '@/types/content';
import { CompareSlider, FilterBar, SectionHeader } from '@/components/molecules';
import { industrySceneRef } from '@/lib/scene/refs';
import styles from './GradeCompare.module.css';

interface GradeCompareProps {
  industries: Industry[];
  copy: { eyebrow: string; title: string; body: string };
}

/** Interactive before/after of the colour grade, on a shot from any industry. */
export function GradeCompare({ industries, copy }: GradeCompareProps) {
  const [id, setId] = useState(industries[0].id);
  const industry = industries.find((i) => i.id === id) ?? industries[0];
  return (
    <section id="grade" className={styles.grade}>
      <div className="wrap">
        <SectionHeader eyebrow={copy.eyebrow} title={copy.title} aside={copy.body} />
        <CompareSlider
          scene={industrySceneRef(industry)}
          beforeLabel="Camera log"
          afterLabel="Graded"
          label="Move the line between the camera file and the graded shot"
        />
        <FilterBar label="Choose a shot" options={industries.map((i) => ({ id: i.id, label: i.label }))} value={id} onChange={setId} />
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import type { Industry } from '@/types/content';
import { Button, Heading } from '@/components/atoms';
import { MediaFrame } from '../MediaFrame/MediaFrame';
import { useInView } from '@/lib/hooks/useInView';
import { industrySceneRef } from '@/lib/scene/refs';
import { plural } from '@/lib/format';
import styles from './IndustryPanel.module.css';

interface IndustryPanelProps {
  industry: Industry;
  videoCount: number;
  onShow: () => void;
}

/** Full-height panel for one industry: its loop, its line and a jump to its work. */
export function IndustryPanel({ industry, videoCount, onShow }: IndustryPanelProps) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { threshold: 0.2 });
  return (
    <article ref={ref} className={`${styles.panel} on-dark`}>
      <MediaFrame media={industry.media} scene={industrySceneRef(industry)} active={visible} />
      <div className={styles.text}>
        <div>
          <Heading as="h3" className={styles.title}>
            {industry.label}
          </Heading>
          <p className={styles.line}>{industry.line}</p>
        </div>
        {videoCount > 0 && (
          <Button variant="solid" cursor="view" onClick={onShow}>
            See {plural(videoCount, 'video')}
          </Button>
        )}
      </div>
    </article>
  );
}

interface PanelCardProps {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  onCta?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

/** Text-only panel in the same rail, e.g. the closing "Not on the list?" card. */
export function PanelCard({ eyebrow, title, body, cta, href, onCta }: PanelCardProps) {
  return (
    <article className={`${styles.panel} ${styles.card}`}>
      <div>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <Heading as="h3" className={styles.title}>
          {title}
        </Heading>
        <p className={styles.body}>{body}</p>
      </div>
      <Button variant="solid" href={href} onClick={onCta}>
        {cta}
      </Button>
    </article>
  );
}

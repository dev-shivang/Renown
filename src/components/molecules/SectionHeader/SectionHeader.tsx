'use client';

import { useRef, type ReactNode } from 'react';
import { Eyebrow, Heading, Text } from '@/components/atoms';
import { useReveal } from '@/lib/motion/reveal';
import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  /** Short supporting line, shown to the right on wide screens. */
  aside?: ReactNode;
  id?: string;
}

/** Eyebrow + large serif title (revealed on scroll) + optional aside. */
export function SectionHeader({ eyebrow, title, aside, id }: SectionHeaderProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useReveal(titleRef);
  return (
    <div className={styles.header}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading ref={titleRef} id={id}>
          {title}
        </Heading>
      </div>
      {aside && (
        <Text tone="muted" className={styles.aside}>
          {aside}
        </Text>
      )}
    </div>
  );
}

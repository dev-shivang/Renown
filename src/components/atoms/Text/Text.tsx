import type { ElementType, HTMLAttributes, ReactNode, Ref } from 'react';
import styles from './Text.module.css';

interface Props extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}

const cx = (...c: (string | undefined | false)[]) => c.filter(Boolean).join(' ');

/** Small muted label above a section title. */
export function Eyebrow({ as: Tag = 'p', className, ...rest }: Props) {
  return <Tag {...rest} className={cx(styles.eyebrow, className)} />;
}

type HeadingSize = 'display' | 'section' | 'title' | 'card';

/** Serif heading. `size` sets the visual scale independently of the level. */
export function Heading({ as: Tag = 'h2', size = 'section', className, ...rest }: Props & { size?: HeadingSize }) {
  return <Tag {...rest} className={cx(styles.heading, styles[size], className)} />;
}

/** Body copy. `tone="muted"` for secondary text, `size="lead"` for intro paragraphs. */
export function Text({
  as: Tag = 'p',
  tone,
  size,
  className,
  ...rest
}: Props & { tone?: 'muted' | 'accent'; size?: 'lead' | 'small' }) {
  return <Tag {...rest} className={cx(tone && styles[tone], size && styles[size], className)} />;
}

/** Tabular numerals for timecodes and counters. */
export function Timecode({ className, ...rest }: HTMLAttributes<HTMLSpanElement> & { ref?: Ref<HTMLSpanElement> }) {
  return <span {...rest} className={cx(styles.timecode, className)} />;
}

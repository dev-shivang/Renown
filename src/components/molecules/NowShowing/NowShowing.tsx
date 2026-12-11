import { RecDot } from '@/components/atoms';
import styles from './NowShowing.module.css';

interface NowShowingProps {
  industry: string;
  detail?: string;
  cue?: string;
  className?: string;
}

/** "● Now showing Skincare — Dew State for Velour Skin" strip over the reel. */
export function NowShowing({ industry, detail, cue, className }: NowShowingProps) {
  return (
    <p className={[styles.now, className].filter(Boolean).join(' ')}>
      <span className={styles.group} aria-live="polite">
        <RecDot />
        <span>Now showing</span>
        <b>{industry}</b>
        {detail && <span>{detail}</span>}
      </span>
      {cue && (
        <span className={styles.cue} data-cue>
          {cue}
        </span>
      )}
    </p>
  );
}

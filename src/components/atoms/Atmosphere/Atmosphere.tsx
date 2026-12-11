import styles from './Atmosphere.module.css';

/** Soft glow at the page edges in the current ambient tint (`--amb`). */
export function AmbientGlow() {
  return <div className={styles.glow} aria-hidden="true" />;
}

/** Animated film grain over the whole page. */
export function Grain() {
  return <div className={styles.grain} aria-hidden="true" />;
}

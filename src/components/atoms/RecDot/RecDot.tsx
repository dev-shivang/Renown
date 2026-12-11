import styles from './RecDot.module.css';

/** Blinking red "recording" dot. */
export function RecDot() {
  return <span className={styles.dot} aria-hidden="true" />;
}

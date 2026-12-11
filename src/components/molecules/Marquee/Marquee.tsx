import styles from './Marquee.module.css';

/** Endless horizontal scroll of names. Pauses on hover; static with reduced motion. */
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className={styles.marquee}>
      <ul className={styles.track}>
        {[...items, ...items].map((name, k) => (
          <li key={k} aria-hidden={k >= items.length || undefined}>
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

import type { ReactNode } from 'react';
import styles from './Tag.module.css';

/** Static outlined pill, e.g. a deliverable. */
export function Tag({ children }: { children: ReactNode }) {
  return <span className={styles.tag}>{children}</span>;
}

export function TagList({ items }: { items: string[] }) {
  return (
    <ul className={styles.list}>
      {items.map((t) => (
        <li key={t}>
          <Tag>{t}</Tag>
        </li>
      ))}
    </ul>
  );
}

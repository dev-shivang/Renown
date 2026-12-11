import styles from './SiteFooter.module.css';

interface SiteFooterProps {
  name: string;
  line: string;
  email: string;
  year: number;
}

/** Oversized wordmark and the essentials. */
export function SiteFooter({ name, line, email, year }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.word} aria-hidden="true">
        {name}
      </div>
      <div className={styles.row}>
        <span>{line}</span>
        <a href={`mailto:${email}`}>{email}</a>
        <span>
          © {year} {name}
        </span>
      </div>
    </footer>
  );
}

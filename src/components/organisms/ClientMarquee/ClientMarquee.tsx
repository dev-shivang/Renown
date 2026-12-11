import { Eyebrow } from '@/components/atoms';
import { Marquee } from '@/components/molecules';
import styles from './ClientMarquee.module.css';

export function ClientMarquee({ eyebrow, names }: { eyebrow: string; names: string[] }) {
  return (
    <section className={styles.clients} aria-label="Brands">
      <Eyebrow className="wrap">{eyebrow}</Eyebrow>
      <Marquee items={names} />
    </section>
  );
}

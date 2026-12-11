'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { Button, IconButton } from '@/components/atoms';
import { ThemeToggle } from '@/components/molecules';
import { lockScroll, scrollToTarget, unlockScroll } from '@/lib/motion/scroll';
import styles from './SiteHeader.module.css';

export interface NavLink {
  href: `#${string}`;
  label: string;
}

interface SiteHeaderProps {
  name: string;
  links: NavLink[];
  cta: NavLink;
}

/** Fixed header that tucks away while scrolling down and returns on the way up. */
export function SiteHeader({ name, links, cta }: SiteHeaderProps) {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 240);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll('menu');
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      unlockScroll('menu');
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const jump = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    // Wait a tick so the menu's scroll lock is released first.
    requestAnimationFrame(() => scrollToTarget(href));
  };

  return (
    <>
      <header className={`${styles.header} ${hidden ? styles.hidden : ''}`}>
        <a className={styles.logo} href="#top" onClick={(e) => jump(e, '#top')}>
          {name}
        </a>
        <div className={styles.right}>
          <nav className={styles.links} aria-label="Main">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => jump(e, l.href)}>
                {l.label}
              </a>
            ))}
            <Button href={cta.href} className={styles.cta} onClick={(e) => jump(e, cta.href)}>
              {cta.label}
            </Button>
          </nav>
          <ThemeToggle />
          <Button className={styles.menuButton} aria-expanded={menuOpen} aria-haspopup="dialog" onClick={() => setMenuOpen(true)}>
            Menu
          </Button>
        </div>
      </header>

      {menuOpen && (
        <div className={styles.sheet} role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent>
          <IconButton icon="close" label="Close menu" tipAlign="end" className={styles.close} onClick={() => setMenuOpen(false)} autoFocus />
          {[...links, cta].map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => jump(e, l.href)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

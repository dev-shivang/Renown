'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/motion/gsap';
import { markIntroDone } from '@/lib/motion/intro';
import { lockScroll, unlockScroll } from '@/lib/motion/scroll';
import { INTRO_KEY } from '@/lib/theme';
import styles from './IntroTitleCard.module.css';

interface IntroTitleCardProps {
  name: string;
  /** Line under the name, e.g. "presents". */
  presents: string;
}

/**
 * Opening title card, like the start of a screening: a projector beam
 * flickers, the studio name resolves, then letterbox bars part to reveal
 * the reel. Plays once per session and can be skipped (button, Esc, Enter).
 * Skipped up front when seen this session, on a direct video link or with
 * reduced motion (decided by the head script, before paint).
 */
export function IntroTitleCard({ name, presents }: IntroTitleCardProps) {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (document.documentElement.dataset.intro === 'skip') {
      markIntroDone();
      return;
    }
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* ignore */
    }
    lockScroll('intro');

    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const title = q('[data-title]');
    const beam = q('[data-beam]');
    const flash = q('[data-flash]');
    const skipButton = q<HTMLButtonElement>('[data-skip]');
    const bars = el.querySelectorAll('[data-bar]');

    const tl = gsap.timeline({
      onComplete: () => {
        window.removeEventListener('keydown', onKey);
        unlockScroll('intro');
        setGone(true);
      },
    });
    const skip = () => {
      if (tl.time() < tl.labels.open) tl.seek('open');
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') skip();
    };

    tl.to(beam, { opacity: 1, duration: 0.7, ease: 'power1.inOut' }, 0.15)
      .fromTo(flash, { opacity: 0 }, { opacity: 0.45, duration: 0.07, yoyo: true, repeat: 1, ease: 'none', immediateRender: false })
      .fromTo(
        title,
        { opacity: 0, letterSpacing: '.24em', filter: 'blur(8px)' },
        { opacity: 1, letterSpacing: '0em', filter: 'blur(0px)', duration: 1.2, ease: 'expo.out' },
        '-=.05',
      )
      .to([title, beam], { opacity: 0, duration: 0.4, ease: 'power2.in' }, '+=.35')
      .addLabel('open')
      .set(title, { opacity: 0 })
      .set(skipButton, { display: 'none' })
      .set(bars, { opacity: 1 })
      .set(el, { background: 'transparent' })
      .add(markIntroDone)
      .to(bars, { height: () => Math.round(window.innerHeight * 0.09), duration: 1.2, ease: 'expo.inOut' })
      .to(bars, { opacity: 0, duration: 0.25 });

    skipButton.addEventListener('click', skip);
    window.addEventListener('keydown', onKey);
    return () => {
      tl.kill();
      skipButton.removeEventListener('click', skip);
      window.removeEventListener('keydown', onKey);
      unlockScroll('intro');
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} className={styles.intro}>
      <div className={styles.beam} data-beam aria-hidden="true" />
      <div className={styles.flash} data-flash aria-hidden="true" />
      <div className={styles.title} data-title>
        <span className={styles.name}>{name}</span>
        <span className={styles.presents}>{presents}</span>
      </div>
      <div className={`${styles.bar} ${styles.top}`} data-bar aria-hidden="true" />
      <div className={`${styles.bar} ${styles.bottom}`} data-bar aria-hidden="true" />
      <button type="button" className={styles.skip} data-skip>
        Skip intro
      </button>
    </div>
  );
}

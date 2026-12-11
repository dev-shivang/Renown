'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/atoms';
import { scrollToTarget } from '@/lib/motion/scroll';
import styles from './BookCallFab.module.css';

interface BookCallFabProps {
  label: string;
  /** Section id to scroll to; the button hides while it is on screen. */
  target: string;
}

/** Floating call-to-action that appears after the hero and steps aside near the form. */
export function BookCallFab({ label, target }: BookCallFabProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let nearTarget = false;
    const update = () => setShow(window.scrollY > window.innerHeight * 0.9 && !nearTarget);
    const el = document.getElementById(target);
    const io = new IntersectionObserver(([e]) => {
      nearTarget = e.isIntersecting;
      update();
    });
    if (el) io.observe(el);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, [target]);

  return (
    <Button
      variant="solid"
      href={`#${target}`}
      className={`${styles.fab} ${show ? styles.on : ''}`}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      onClick={(e) => {
        e.preventDefault();
        scrollToTarget(`#${target}`);
      }}
    >
      {label}
    </Button>
  );
}

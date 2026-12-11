'use client';

import { useSyncExternalStore } from 'react';
import { IconButton } from '@/components/atoms';
import { readTheme, writeTheme, type Theme } from '@/lib/theme';

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
}

/** Switches between the dark (default) and light themes and remembers the choice. */
export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => 'dark');
  const light = theme === 'light';
  return (
    <IconButton
      icon={light ? 'moon' : 'sun'}
      tipAlign="end"
      label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      onClick={() => writeTheme(light ? 'dark' : 'light')}
    />
  );
}

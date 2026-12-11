'use client';

/**
 * The page's ambient glow (`--amb`) takes the tint of whatever is on screen.
 * `base` is the resting colour (changes with the work filter); `setAmbient`
 * overrides it temporarily (industries rail) and `resetAmbient` returns to it.
 */
export const DEFAULT_AMBIENT = '#C9A96E';

let base = DEFAULT_AMBIENT;
let current = '';

export function setAmbient(color: string) {
  if (color === current) return;
  current = color;
  document.documentElement.style.setProperty('--amb', color);
}

export function setAmbientBase(color: string) {
  base = color;
  setAmbient(color);
}

export const resetAmbient = () => setAmbient(base);

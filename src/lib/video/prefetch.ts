'use client';

import type { Media } from '@/types/content';
import { isConstrained } from './network';

const done = new Set<string>();

/**
 * Warms the full stream while the visitor hovers a card, so the player starts
 * in under a second when they click. Only the small HLS manifest (or the
 * poster) is fetched; video segments are not.
 */
export function prefetchMedia(media?: Media) {
  if (!media || isConstrained()) return;
  const url = media.stream ?? media.poster;
  if (!url || done.has(url)) return;
  done.add(url);
  fetch(url, { priority: 'low' } as RequestInit).catch(() => done.delete(url));
  // Load hls.js itself ahead of time where it will be needed.
  if (media.stream) import('hls.js').catch(() => {});
}

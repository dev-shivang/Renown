'use client';

import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useIntroDone } from '@/lib/motion/intro';
import { REEL_ID } from './ids';

export { REEL_ID };

export interface PlayerState {
  ids: string[];
  index: number;
}

interface PlayerApi {
  state: PlayerState | null;
  /** Open `ids[index]`; arrows step through the rest of `ids`. */
  open: (ids: string[], index: number) => void;
  openReel: () => void;
  setIndex: (index: number) => void;
  close: () => void;
}

const PlayerContext = createContext<PlayerApi | null>(null);

export function usePlayer() {
  const ctx = use(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside <PlayerProvider>');
  return ctx;
}

/** Every video, the showreel included, has a page: /work/[slug]. */
export const sharePath = (id: string) => `/work/${encodeURIComponent(id)}`;
export const shareUrl = (id: string) => `${window.location.origin}${sharePath(id)}`;

interface ProviderProps {
  /** Every project slug, in display order (the playlist for deep links). */
  allIds: string[];
  /** Open this video once the page is ready (from /work/[slug]). */
  initialId?: string;
  children: ReactNode;
}

/**
 * Holds which video is open. The address bar follows it (/work/slug), so a
 * refresh or a copied URL lands on the same video, and closing returns to /.
 */
export function PlayerProvider({ allIds, initialId, children }: ProviderProps) {
  const introDone = useIntroDone();
  const [chosen, setChosen] = useState<PlayerState | null>(null);
  // Until the visitor opens or closes something, a deep link decides what is open.
  const [touched, setTouched] = useState(false);

  const deepLink = useMemo<PlayerState | null>(() => {
    if (!initialId) return null;
    if (initialId === REEL_ID) return { ids: [REEL_ID], index: 0 };
    const index = allIds.indexOf(initialId);
    return index >= 0 ? { ids: allIds, index } : null;
  }, [initialId, allIds]);

  const state = touched ? chosen : introDone ? deepLink : null;

  useEffect(() => {
    const path = state ? sharePath(state.ids[state.index]) : '/';
    if (window.location.pathname !== path) window.history.replaceState(window.history.state, '', path);
  }, [state]);

  const open = useCallback((ids: string[], index: number) => {
    setTouched(true);
    setChosen({ ids, index });
  }, []);
  const openReel = useCallback(() => open([REEL_ID], 0), [open]);
  const close = useCallback(() => {
    setTouched(true);
    setChosen(null);
  }, []);
  const setIndex = useCallback(
    (index: number) => {
      setTouched(true);
      setChosen(state ? { ...state, index } : null);
    },
    [state],
  );

  const api = useMemo(() => ({ state, open, openReel, setIndex, close }), [state, open, openReel, setIndex, close]);
  return <PlayerContext value={api}>{children}</PlayerContext>;
}

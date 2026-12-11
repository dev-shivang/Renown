'use client';

import { createContext, use, useCallback, useMemo, useState, type ReactNode } from 'react';
import { scrollToTarget } from '@/lib/motion/scroll';

export const ALL = 'all';

interface WorkFilterApi {
  filter: string;
  setFilter: (id: string) => void;
  /** Filter the grid to an industry and scroll to it. */
  showIndustry: (id: string) => void;
}

const WorkFilterContext = createContext<WorkFilterApi | null>(null);

export function useWorkFilter() {
  const ctx = use(WorkFilterContext);
  if (!ctx) throw new Error('useWorkFilter must be used inside <WorkFilterProvider>');
  return ctx;
}

export function WorkFilterProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState(ALL);

  const showIndustry = useCallback((id: string) => {
    setFilter(id);
    // Let the grid re-render before measuring the scroll target.
    setTimeout(() => scrollToTarget('#work'), 40);
  }, []);

  const api = useMemo(() => ({ filter, setFilter, showIndustry }), [filter, showIndustry]);
  return <WorkFilterContext value={api}>{children}</WorkFilterContext>;
}

'use client';

import { createContext, useContext } from 'react';

export interface QuoteOptions { service?: string; subject?: string }

export interface SiteContextValue {
  /** Navigation interne avec la transition « changement de planche ». */
  go: (href: string) => void;
  openQuote: (options?: QuoteOptions) => void;
  closeQuote: () => void;
  toast: (message: string, isError?: boolean) => void;
}

export const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite doit être utilisé dans <SiteShell>.');
  return ctx;
}

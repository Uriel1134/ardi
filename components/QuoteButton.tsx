'use client';

import type { ReactNode } from 'react';
import { useSite } from './site-context';

/** Bouton qui ouvre la fenêtre « Demander une prestation », éventuellement pré-remplie. */
export default function QuoteButton({
  children,
  className = 'btn btn--gold',
  service,
  subject,
}: {
  children: ReactNode;
  className?: string;
  service?: string;
  subject?: string;
}) {
  const { openQuote } = useSite();
  return (
    <button type="button" className={className} onClick={() => openQuote({ service, subject })}>
      {children}
    </button>
  );
}

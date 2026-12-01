import TLink from './TLink';
import { ArrowLeft, ArrowRight } from './Icons';
import { HOME_SHEET, SHEETS } from '@/lib/site';

type Item = { n: string; title: string; href: string; preview?: string };

/** Bas de page : planche précédente / suivante (ou projet, article voisin). */
export function NeighbourNav({ prev, next, prevLabel, nextLabel, label }: {
  prev: Item; next: Item; prevLabel: string; nextLabel: string; label: string;
}) {
  return (
    <nav className="sheet-nav" aria-label={label}>
      <div className="wrap sheet-nav__inner">
        <TLink className="sheet-nav__link" href={prev.href} data-preview={prev.preview}>
          <span className="mono"><ArrowLeft /> {prevLabel}</span>
          <strong><em>{prev.n}</em> {prev.title}</strong>
        </TLink>
        <TLink className="sheet-nav__link sheet-nav__link--next" href={next.href} data-preview={next.preview}>
          <span className="mono">{nextLabel} <ArrowRight /></span>
          <strong><em>{next.n}</em> {next.title}</strong>
        </TLink>
      </div>
    </nav>
  );
}

export default function SheetNav({ current }: { current: string }) {
  const i = SHEETS.findIndex((s) => s.id === current);
  const prev = i > 0 ? SHEETS[i - 1] : HOME_SHEET;
  const next = SHEETS[i + 1] ?? HOME_SHEET;
  return (
    <NeighbourNav
      label="Planches voisines"
      prev={prev}
      next={next}
      prevLabel="Planche précédente"
      nextLabel="Planche suivante"
    />
  );
}

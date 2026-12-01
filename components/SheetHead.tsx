import type { ReactNode } from 'react';
import TLink from './TLink';

interface Props {
  n: string;
  title: ReactNode;
  lede: ReactNode;
  strip: { label: string; value: ReactNode }[];
}

/** En-tête de planche : fil d'Ariane, titre, grand numéro en contour, bandeau façon cartouche. */
export default function SheetHead({ n, title, lede, strip }: Props) {
  return (
    <header className="sheet-head">
      <div className="wrap">
        <p className="crumbs">
          <TLink href="/">Accueil</TLink> / Planche {n}
        </p>
        <div className="sheet-head__grid">
          <div>
            <h1 className="sheet-head__title">{title}</h1>
            <p className="lede">{lede}</p>
          </div>
          <span className="sheet-head__num" aria-hidden="true">{n}</span>
        </div>
        <dl className="sheet-strip">
          {strip.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

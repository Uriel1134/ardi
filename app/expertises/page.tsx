import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import ServicesAccordion from '@/components/ServicesAccordion';
import QuoteButton from '@/components/QuoteButton';
import TLink from '@/components/TLink';
import { ArrowRight } from '@/components/Icons';
import { POLES } from '@/lib/poles';
import { poleHref, sheet } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Expertises — études, contrôle des travaux, diagnostic structurel',
  description:
    "Bureau d'études génie civil au Bénin : études techniques et ingénierie, contrôle et supervision des travaux, expertise bâtiment, diagnostic structurel, investigations et essais non destructifs.",
};

const AUDIENCE = [
  ['Particuliers', 'Un interlocuteur technique pour sécuriser votre projet de construction ou comprendre les désordres de votre bâtiment.'],
  ['Promoteurs et entreprises', 'Études, dimensionnement et contrôle des travaux confiés à vos entreprises de construction.'],
  ['Banques et institutions', 'Expertises et diagnostics documentés pour éclairer une décision de financement ou d’investissement.'],
  ['Gestionnaires immobiliers', 'Inspection et évaluation de l’état de conservation de vos parcs, priorisation des interventions.'],
];

export default function ExpertisesPage() {
  const n = sheet('expertises').n;
  return (
    <>
      <SheetHead
        n={n}
        title={<>Trois pôles d&apos;ingénierie, <em>un seul interlocuteur technique.</em></>}
        lede="Études, contrôle, expertise : nous intervenons à chaque étape de la vie d'un ouvrage. Confiez-nous une mission ou l'ensemble."
        strip={[
          { label: 'Pôle 01', value: 'Études & ingénierie' },
          { label: 'Pôle 02', value: 'Contrôle & supervision' },
          { label: 'Pôle 03', value: 'Expertise & diagnostic' },
          { label: 'Livrables', value: 'Notes, plans, rapports' },
        ]}
      />

      <section className="section expertise on-dark" style={{ marginTop: 'clamp(3rem,6vw,5rem)' }}>
        <div className="wrap">
          <div className="lifecycle lifecycle--3" aria-hidden="true">
            <span>Avant les travaux · Concevoir</span>
            <span>Pendant les travaux · Contrôler</span>
            <span>Ouvrages existants · Diagnostiquer</span>
          </div>
          <ServicesAccordion />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{n}.B</b> Fiches détaillées</p>
              <h2 className="h-section">Le détail de chaque pôle.</h2>
            </div>
          </div>
          <div className="pole-index">
            {POLES.map((p) => (
              <TLink className="index-row reveal" href={poleHref(p.slug)} data-preview={p.image} key={p.id}>
                <span className="index-row__n">Pôle {p.code}</span>
                <span className="index-row__t">{p.short}</span>
                <span className="index-row__d">{p.teaser}</span>
                <span className="index-row__m">{p.groups.reduce((s, g) => s + g.items.length, 0)} prestations</span>
                <span className="index-row__a"><ArrowRight /></span>
              </TLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{n}.C</b> Pour qui</p>
              <h2 className="h-section">Des maîtres d&apos;ouvrage très différents, une même exigence.</h2>
            </div>
          </div>
          <div className="audience">
            {AUDIENCE.map(([t, d], i) => (
              <div className="aud reveal" key={t}>
                <span className="aud__n">0{i + 1}</span>
                <h3 className="aud__t">{t}</h3>
                <p className="aud__d">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="brief brief--compact">
        <div className="wrap brief__inner">
          <div>
            <p className="mono">Vous ne savez pas quel pôle solliciter&nbsp;?</p>
            <h2>Présentez-nous votre besoin, nous vous orientons vers la prestation adaptée.</h2>
          </div>
          <QuoteButton className="btn btn--navy">Demander une prestation <ArrowRight /></QuoteButton>
        </div>
      </section>

      <SheetNav current="expertises" />
    </>
  );
}

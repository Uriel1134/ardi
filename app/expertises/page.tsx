import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import ServicesAccordion from '@/components/ServicesAccordion';
import QuoteButton from '@/components/QuoteButton';
import { ArrowRight } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Expertises',
  description:
    'Études techniques et ingénierie, construction et travaux, expertise et diagnostic immobilier, gestion et valorisation du patrimoine au Bénin.',
};

const AUDIENCE = [
  ['Particuliers', 'Votre maison, celle de votre famille : un ingénieur qui vous explique chaque choix et protège votre budget.'],
  ['Promoteurs', "Études de faisabilité, plannings tenus et immeubles livrés sans réserve pour commercialiser à l'heure."],
  ['Entreprises', "Sièges, entrepôts, plateformes logistiques : des ouvrages dimensionnés pour l'usage réel."],
  ['Institutions', 'Bâtiments publics, santé, infrastructures : rigueur documentaire et conformité réglementaire.'],
];

export default function ExpertisesPage() {
  return (
    <>
      <SheetHead
        n="02"
        title={<>Quatre pôles, <em>un seul interlocuteur.</em></>}
        lede="Du premier croquis à l'entretien, nos pôles suivent le cycle de vie d'un ouvrage. Confiez-nous une étape ou l'ensemble."
        strip={[
          { label: 'Pôles', value: 'A · B · C · D' },
          { label: 'Phases couvertes', value: 'Conception → entretien' },
          { label: 'Référentiels', value: 'Eurocodes · BAEL' },
          { label: 'Outils', value: 'BIM · maquettes 3D' },
        ]}
      />

      <section className="section expertise on-dark" style={{ marginTop: 'clamp(3rem,6vw,5rem)' }}>
        <div className="wrap">
          <div className="lifecycle" aria-hidden="true">
            <span>Phase 1 · Concevoir</span>
            <span>Phase 2 · Réaliser</span>
            <span>Phase 3 · Diagnostiquer</span>
            <span>Phase 4 · Pérenniser</span>
          </div>
          <ServicesAccordion />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>02.B</b> Pour qui</p>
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
            <h2>Décrivez la situation. Nous orientons votre demande vers le bon ingénieur.</h2>
          </div>
          <QuoteButton className="btn btn--navy">Décrire mon besoin <ArrowRight /></QuoteButton>
        </div>
      </section>

      <SheetNav current="expertises" />
    </>
  );
}

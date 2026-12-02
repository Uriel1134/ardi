import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import Registry from '@/components/Registry';
import TLink from '@/components/TLink';
import { ArrowRight } from '@/components/Icons';
import { INTERVENTION_TYPES } from '@/lib/data';
import { pad, projects, sheet } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Références — études, contrôle, expertise et diagnostic',
  description:
    "Références d'ARDI du Patrimoine classées par type d'intervention : études techniques et conception, contrôle et supervision des travaux, expertise et diagnostic, investigations et essais techniques.",
};

export default function ProjetsPage() {
  const count = (t: string) => pad(projects.filter((p) => p.type === t).length);
  return (
    <>
      <SheetHead
        n={sheet('projets').n}
        title="Registre des références."
        lede="Chaque fiche précise la mission confiée à ARDI : études, contrôle, expertise ou investigations. Les travaux sont exécutés par les entreprises de construction retenues par les maîtres d'ouvrage."
        strip={[
          { label: 'Études & conception', value: count(INTERVENTION_TYPES[0]) },
          { label: 'Contrôle & supervision', value: count(INTERVENTION_TYPES[1]) },
          { label: 'Expertise & diagnostic', value: count(INTERVENTION_TYPES[2]) },
          { label: 'Investigations & essais', value: count(INTERVENTION_TYPES[3]) },
        ]}
      />

      <section className="section section--tight">
        <div className="wrap">
          <Registry projects={projects} />
        </div>
      </section>

      <section className="brief brief--compact">
        <div className="wrap brief__inner">
          <div>
            <p className="mono">Votre ouvrage, notre prochaine mission</p>
            <h2>Une étude, un contrôle de chantier, un diagnostic&nbsp;? Présentez-nous votre besoin.</h2>
          </div>
          <TLink className="btn btn--navy" href="/contact">Présenter mon besoin <ArrowRight /></TLink>
        </div>
      </section>

      <SheetNav current="projets" />
    </>
  );
}

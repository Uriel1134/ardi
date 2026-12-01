import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import Registry from '@/components/Registry';
import TLink from '@/components/TLink';
import { ArrowRight } from '@/components/Icons';
import { pad, projects } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Projets',
  description:
    "Registre des projets d'ARDI du Patrimoine : ouvrages livrés, chantiers en cours, études et projets à venir au Bénin.",
};

export default function ProjetsPage() {
  const done = projects.filter((p) => p.status === 'Réalisé').length;
  const live = projects.filter((p) => p.status === "En cours d'exécution").length;
  return (
    <>
      <SheetHead
        n="03"
        title="Registre des projets."
        lede="Ce que nous avons construit, ce qui sort de terre, ce qui se dessine."
        strip={[
          { label: 'Au registre', value: `${pad(projects.length)} projets` },
          { label: 'Livrés', value: pad(done) },
          { label: 'En chantier', value: pad(live) },
          { label: 'Domaines', value: 'Pôles A — D' },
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
            <p className="mono">Votre projet pourrait rejoindre ce registre</p>
            <h2>Racontez-nous ce que vous voulez bâtir, rénover ou faire expertiser.</h2>
          </div>
          <TLink className="btn btn--navy" href="/contact">Démarrer un projet <ArrowRight /></TLink>
        </div>
      </section>

      <SheetNav current="projets" />
    </>
  );
}

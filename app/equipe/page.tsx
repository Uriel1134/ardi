import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import { ArrowRight } from '@/components/Icons';
import { company } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Équipe',
  description:
    "L'équipe d'ARDI du Patrimoine : ingénieurs génie civil, architectes, conducteurs de travaux et experts en pathologies du bâtiment.",
};

const MEMBERS = [
  { img: 'photo-1560250097-0b93528c311a', unit: 'Direction générale', role: 'Directeur général, ingénieur génie civil', bio: "Quinze ans de direction de chantiers complexes et d'ingénierie des structures en Afrique de l'Ouest." },
  { img: 'photo-1573496359142-b8d87734a5a2', unit: "Bureau d'études", role: 'Responsable conception & BIM', bio: "Architecture bioclimatique, modélisation numérique et coordination des plans d'exécution." },
  { img: 'photo-1507003211169-0a1dd7228f2d', unit: 'Travaux', role: 'Conducteur principal de travaux', bio: 'Présent chaque jour sur site : approvisionnements, sécurité et tenue du calendrier.' },
  { img: 'photo-1580489944761-15a19d654956', unit: 'Diagnostic', role: 'Expert pathologies du bâtiment', bio: 'Auscultation non destructive, infiltrations, fissuration et reprises en sous-œuvre.' },
];

const PRINCIPLES = [
  ['i.', "Le terrain d'abord", 'Aucun diagnostic ni dimensionnement sans visite. Les plans ne disent pas tout ce que le sol et les murs racontent.'],
  ['ii.', 'Un nom, un numéro', "Chaque dossier a un ingénieur référent. C'est lui que vous appelez, du devis à la réception."],
  ['iii.', 'Tout par écrit', 'Comptes rendus de chantier, plans à jour, réserves levées : vous gardez la trace de chaque décision.'],
];

export default function EquipePage() {
  return (
    <>
      <SheetHead
        n="04"
        title={<>Des ingénieurs <em>qui vont sur le chantier.</em></>}
        lede="Ingénieurs, architectes, conducteurs de travaux et diagnostiqueurs travaillent dans les mêmes locaux, sur les mêmes dossiers."
        strip={[
          { label: 'Métiers', value: '4' },
          { label: 'Disciplines', value: 'Génie civil · Architecture' },
          { label: 'Interlocuteur', value: '1 référent par dossier' },
          { label: 'Basée à', value: 'Sékandji' },
        ]}
      />

      <section className="section">
        <div className="wrap">
          <div className="team">
            {MEMBERS.map((m) => (
              <article className="member reveal" key={m.unit}>
                <div className="member__img">
                  <img src={`https://images.unsplash.com/${m.img}?auto=format&fit=crop&w=600&q=80`} alt={m.role} loading="lazy" />
                </div>
                <p className="member__unit">{m.unit}</p>
                <h2 className="member__role">{m.role}</h2>
                <p className="member__bio">{m.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>04.B</b> Façon de travailler</p>
              <h2 className="h-section">Trois habitudes que nous ne négocions pas.</h2>
            </div>
          </div>
          <div className="principles">
            {PRINCIPLES.map(([n, t, d]) => (
              <div className="principle reveal" key={n}>
                <span className="mono" style={{ color: 'var(--gold-deep)' }}>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="join reveal">
            <div>
              <p className="mono">Nous rejoindre</p>
              <h2>Ingénieur, technicien, conducteur de travaux&nbsp;? Parlons-en.</h2>
              <p>
                Nous recevons volontiers les candidatures spontanées et les demandes de stage. Joignez votre CV et quelques mots
                sur les chantiers qui vous ont marqué.
              </p>
            </div>
            <a className="btn btn--gold" href={`mailto:${company.email}?subject=${encodeURIComponent('Candidature spontanée')}`}>
              Envoyer une candidature <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      <SheetNav current="equipe" />
    </>
  );
}

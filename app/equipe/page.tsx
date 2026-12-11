import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import Portrait from '@/components/Portrait';
import { ArrowRight } from '@/components/Icons';
import { DEPARTMENTS, DIRECTION } from '@/lib/poles';
import { sheet, waNumber } from '@/lib/site';

// Candidature : message WhatsApp pré-rempli ; le candidat y joint son CV.
const JOB_WA = `https://wa.me/${waNumber()}?text=${encodeURIComponent(
  [
    'Bonjour ARDI du Patrimoine,',
    '',
    'Je souhaite vous adresser une candidature (emploi / stage).',
    '',
    '*Nom et prénom :* ',
    '*Poste ou domaine visé :* ',
    '*Département :* Études & conception / Contrôle & supervision / Expertise & diagnostic',
    '',
    'Vous trouverez mon CV en pièce jointe.',
  ].join('\n'),
)}`;

export const metadata: Metadata = {
  title: 'Équipe — organisation et départements techniques',
  description:
    "Organisation d'ARDI du Patrimoine : direction générale et départements études techniques et conception, contrôle et supervision, expertise et diagnostic.",
};

const PRINCIPLES = [
  ['i.', "Le terrain d'abord", 'Aucun diagnostic ni dimensionnement sans visite. Les plans ne disent pas tout ce que le sol et les murs racontent.'],
  ['ii.', 'Un interlocuteur technique', 'Chaque mission a un référent qui suit votre dossier de la première visite au rapport final.'],
  ['iii.', 'Tout par écrit', 'Comptes rendus, rapports et recommandations : vous gardez la trace de chaque constat et de chaque décision.'],
];

export default function EquipePage() {
  const n = sheet('equipe').n;
  return (
    <>
      <SheetHead
        n={n}
        title={<>Une direction, <em>trois départements techniques.</em></>}
        lede="Chaque mission est confiée au département compétent, sous la coordination de la direction générale."
        strip={[
          { label: 'Département 01', value: 'Études & conception' },
          { label: 'Département 02', value: 'Contrôle & supervision' },
          { label: 'Département 03', value: 'Expertise & diagnostic' },
          { label: 'Siège', value: 'Sékandji' },
        ]}
      />

      {/* Organigramme */}
      <section className="section">
        <div className="wrap">
          <div className="org">
            <article className="org__top reveal">
              <div className="org__avatar"><Portrait person={DIRECTION} code="DG" /></div>
              <div>
                <p className="member__unit">Direction générale</p>
                <h2 className="member__role">{DIRECTION.name}</h2>
                <p className="member__title">{DIRECTION.role}</p>
                <p className="member__bio">Définit les orientations, garantit la qualité des livrables et coordonne les missions.</p>
              </div>
            </article>
            <div className="org__lines" aria-hidden="true"><span /><span /><span /></div>
            <div className="org__deps">
              {DEPARTMENTS.map((d) => (
                <article className="org__dep reveal" key={d.code}>
                  <div className="org__avatar"><Portrait person={d.lead} code={`D.${d.code}`} /></div>
                  <p className="member__unit">Département {d.code}</p>
                  <h2 className="member__role">{d.lead.name}</h2>
                  <p className="member__title">{d.lead.role}</p>
                  <ul className="org__tasks">
                    {d.tasks.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{n}.B</b> Façon de travailler</p>
              <h2 className="h-section">Trois habitudes que nous ne négocions pas.</h2>
            </div>
          </div>
          <div className="principles">
            {PRINCIPLES.map(([k, t, d]) => (
              <div className="principle reveal" key={k}>
                <span className="mono" style={{ color: 'var(--gold-deep)' }}>{k}</span>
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
              <h2>Ingénieur, technicien, dessinateur-projeteur&nbsp;? Parlons-en.</h2>
              <p>
                Nous recevons volontiers les candidatures spontanées et les demandes de stage dans nos trois départements.
                Écrivez-nous sur WhatsApp : le message est prêt, complétez-le et joignez votre CV.
              </p>
            </div>
            <a className="btn btn--gold" href={JOB_WA} target="_blank" rel="noopener">
              Envoyer ma candidature sur WhatsApp <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      <SheetNav current="equipe" />
    </>
  );
}

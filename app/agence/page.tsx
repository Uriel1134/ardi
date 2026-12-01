import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import TLink from '@/components/TLink';
import { ArrowRight } from '@/components/Icons';

export const metadata: Metadata = {
  title: "L'agence",
  description:
    "ARDI du Patrimoine, bureau d'études et entreprise du bâtiment à Sékandji (Bénin) : notre approche, notre méthode en cinq temps et nos quatre engagements.",
};

const PLEDGES = [
  ['i.', 'Une qualité qui dure', "Matériaux contrôlés, règles de l'art respectées, ouvrages pensés pour plusieurs décennies."],
  ['ii.', 'Un accompagnement personnel', 'Un interlocuteur ingénieur qui connaît votre dossier, vous conseille et défend vos intérêts.'],
  ['iii.', 'Des délais tenus', 'Planning établi avant le premier coup de pioche, jalons suivis chaque semaine.'],
  ['iv.', 'Sécurité et fiabilité', 'Contrôles techniques permanents, chantiers sécurisés, conformité réglementaire vérifiée.'],
];

const METHOD = [
  ['Visite & écoute', "Nous visitons le site, écoutons le besoin et relevons l'existant."],
  ['Études', 'Sol, structure, plans et budget : tout est chiffré avant de démarrer.'],
  ['Chantier', "Un conducteur de travaux sur place et un point d'avancement chaque semaine."],
  ['Réception', 'Contrôles, levée des réserves, remise des plans et des documents.'],
  ['Suivi', "Carnet d'entretien et visites périodiques pour préserver la valeur du bien."],
];

const ZONES = ['Cotonou', 'Abomey-Calavi', 'Sèmè-Podji', 'Porto-Novo', 'Grand-Popo', 'Parakou'];

export default function AgencePage() {
  return (
    <>
      <SheetHead
        n="01"
        title={<>Un bureau d&apos;études qui reste <em>après la livraison.</em></>}
        lede="ARDI du Patrimoine accompagne particuliers, promoteurs, entreprises et institutions pendant toute la vie d'un bâtiment."
        strip={[
          { label: 'Siège', value: 'Sékandji, Bénin' },
          { label: 'Ouvrages suivis', value: '45+' },
          { label: 'Surfaces', value: '125 000 m²' },
          { label: 'Pratique', value: '10+ ans' },
        ]}
      />

      <section className="section">
        <div className="wrap">
          <p className="agency__statement reveal" style={{ marginTop: 0 }}>
            De l&apos;étude de sol à la réception des travaux, puis bien au-delà.{' '}
            <span>C&apos;est après la livraison qu&apos;un patrimoine prend ou perd de la valeur&nbsp;: nous restons là pour ce moment-là aussi.</span>
          </p>
          <div className="agency__grid">
            <figure className="agency__media">
              <div className="frame reveal-mask">
                <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" alt="Plans d'exécution sur la table du bureau d'études" loading="lazy" />
              </div>
              <figcaption>Fig. 02 — Bureau d&apos;études, Sékandji</figcaption>
            </figure>
            <div className="agency__body">
              <p className="reveal">
                Nos ingénieurs dimensionnent selon les Eurocodes et le BAEL, modélisent en BIM et passent le temps qu&apos;il faut
                sur le terrain. Sur la côte béninoise, sols compressibles, air salin et remontées capillaires ne pardonnent pas
                les approximations&nbsp;: nous les traitons dès la conception.
              </p>
              <p className="reveal">
                Chaque dossier est suivi par un ingénieur référent, de la première visite à la remise des clés. Vous savez
                toujours qui appeler.
              </p>
              <h3>Nos quatre engagements</h3>
              <ol className="pledges">
                {PLEDGES.map(([n, t, d]) => (
                  <li className="pledge reveal" key={n}>
                    <span className="pledge__n">{n}</span>
                    <span className="pledge__t">{t}</span>
                    <span className="pledge__d">{d}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark-band on-dark">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>01.B</b> Méthode</p>
              <h2 className="h-section">Cinq temps, toujours les mêmes.</h2>
            </div>
            <p className="lede" style={{ maxWidth: '26em' }}>
              Que vous nous confiiez une villa ou un entrepôt de 6&nbsp;500&nbsp;m², le dossier suit le même chemin.
            </p>
          </div>
          <ol className="method">
            {METHOD.map(([t, d], i) => (
              <li className="step reveal" key={t}>
                <span className="step__n">0{i + 1}</span>
                <h3 className="step__t">{t}</h3>
                <p className="step__d">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="sheet-label"><b>01.C</b> Implantation</p>
            <h2 className="h-section" style={{ marginTop: '1.25rem' }}>Basés à Sékandji, présents partout où vous construisez.</h2>
          </div>
          <div>
            <p className="lede">
              Notre siège est à Sékandji, entre Cotonou et Porto-Novo. Nos équipes interviennent sur l&apos;ensemble du territoire
              béninois, du littoral jusqu&apos;au nord du pays.
            </p>
            <div className="zones" aria-label="Communes d'intervention récentes">
              {ZONES.map((z) => <span key={z}>{z}</span>)}
            </div>
            <p style={{ marginTop: '2rem' }}>
              <TLink className="link-arrow" href="/projets">Voir les projets par ville <ArrowRight /></TLink>
            </p>
          </div>
        </div>
      </section>

      <SheetNav current="agence" />
    </>
  );
}

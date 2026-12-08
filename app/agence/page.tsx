import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import TLink from '@/components/TLink';
import { ArrowRight } from '@/components/Icons';
import { ENGAGEMENTS, METHOD, VALUES } from '@/lib/poles';
import { pad, sheet } from '@/lib/site';

export const metadata: Metadata = {
  title: "L'agence — bureau d'études génie civil au Bénin",
  description:
    "ARDI du Patrimoine, structure béninoise d'ingénierie et d'expertise technique : génie civil, bâtiment, contrôle des travaux et diagnostic des ouvrages.",
};

const ROMAN = ['i.', 'ii.', 'iii.', 'iv.'];

export default function AgencePage() {
  const n = sheet('agence').n;
  return (
    <>
      <SheetHead
        n={n}
        title={<>Une expertise technique <em>au service de votre patrimoine.</em></>}
        lede="ARDI du Patrimoine est une structure béninoise spécialisée dans les domaines du génie civil, du bâtiment et de l'expertise technique des ouvrages."
        strip={[
          { label: 'Siège', value: 'Sékandji, Bénin' },
          { label: 'Domaines', value: 'Génie civil · Bâtiment' },
          { label: 'Approche', value: 'Ingénierie · Expertise · Conseil' },
          { label: 'Zone', value: 'Bénin et sous-région' },
        ]}
      />

      <section className="section">
        <div className="wrap">
          <p className="agency__statement reveal" style={{ marginTop: 0 }}>
            Notre mission est d&apos;accompagner les acteurs publics et privés dans la conception, l&apos;analyse, le contrôle,
            le diagnostic et la valorisation de leurs ouvrages et patrimoines immobiliers.{' '}
            <span>
              Nous intervenons à différentes étapes du cycle de vie des bâtiments&nbsp;: de la conception aux études techniques,
              du suivi des travaux à l&apos;expertise des ouvrages existants.
            </span>
          </p>

          <div className="agency__grid">
            <figure className="agency__media">
              <div className="frame reveal-mask">
                <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" alt="Plans et vérifications techniques" loading="lazy" />
              </div>
              <figcaption>Fig. 02 — Bureau d&apos;études, Sékandji</figcaption>
            </figure>

            <div className="agency__body">
              <h3 style={{ marginTop: 0 }}>Nos valeurs</h3>
              <ol className="pledges">
                {VALUES.map((v, i) => (
                  <li className="pledge reveal" key={v.title}>
                    <span className="pledge__n">{ROMAN[i]}</span>
                    <span className="pledge__t">{v.title}</span>
                    <span className="pledge__d">{v.text}</span>
                  </li>
                ))}
              </ol>

              <div className="vision reveal">
                <p className="mono">Notre vision</p>
                <p>
                  Devenir une référence en matière d&apos;ingénierie, d&apos;expertise technique et de diagnostic des bâtiments
                  et ouvrages au Bénin et dans la sous-région.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{n}.B</b> Engagements</p>
              <h2 className="h-section">Ce que vous pouvez attendre de nous.</h2>
            </div>
          </div>
          <div className="pledge-row" style={{ marginTop: 0 }}>
            {ENGAGEMENTS.map((e, i) => (
              <div className="reveal" key={e.title}>
                <span className="pledge__n">{ROMAN[i]}</span>
                <h3 className="pledge__t">{e.title}</h3>
                <p className="pledge__d">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark-band on-dark">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{n}.C</b> Méthode d&apos;intervention</p>
              <h2 className="h-section">Une démarche méthodique et documentée.</h2>
            </div>
            <TLink className="link-arrow" style={{ color: 'var(--white)' }} href="/moyens">Nos moyens techniques <ArrowRight /></TLink>
          </div>
          <ol className="method method--6">
            {METHOD.map((m, i) => (
              <li className="step reveal" key={m.title}>
                <span className="step__n">{pad(i + 1)}</span>
                <h3 className="step__t">{m.title}</h3>
                <p className="step__d">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="sheet-label"><b>{n}.D</b> Implantation</p>
            <h2 className="h-section" style={{ marginTop: '1.25rem' }}>Basés à Sékandji, au service du Bénin et de la sous-région.</h2>
          </div>
          <div>
            <p className="lede">
              Notre siège est à Sékandji, entre Cotonou et Porto-Novo. Nos équipes se déplacent sur les sites de nos clients
              pour les visites, inspections, investigations et contrôles de chantier.
            </p>
            <p style={{ marginTop: '2rem' }}>
              <TLink className="link-arrow" href="/projets">Voir nos références <ArrowRight /></TLink>
            </p>
          </div>
        </div>
      </section>

      <SheetNav current="agence" />
    </>
  );
}

import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import QuoteButton from '@/components/QuoteButton';
import { ArrowRight } from '@/components/Icons';
import SoftwareLogos from '@/components/SoftwareLogos';
import { EQUIPMENT, METHOD, SOFTWARE_NOTE } from '@/lib/poles';
import { pad, sheet } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Moyens techniques — essais non destructifs, géoradar, logiciels',
  description:
    "Équipements d'investigation et de diagnostic (géoradars, détecteur de réseaux, ultrasons, scléromètre, profoscope, caméra thermique), logiciels techniques et méthode d'intervention d'ARDI du Patrimoine.",
};

export default function MoyensPage() {
  const n = sheet('moyens').n;
  return (
    <>
      <SheetHead
        n={n}
        title={<>Des mesures <em>avant les conclusions.</em></>}
        lede="Nos diagnostics et contrôles s'appuient sur des équipements d'investigation, des logiciels de conception et de calcul, et une méthode d'intervention documentée."
        strip={[
          { label: 'Équipements', value: `${pad(EQUIPMENT.length)} appareils` },
          { label: 'Logiciels', value: 'Conception & calcul' },
          { label: 'Méthode', value: `${METHOD.length} étapes` },
          { label: 'Restitution', value: 'Rapport technique' },
        ]}
      />

      <section className="section">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{n}.A</b> Équipements d&apos;investigation et de diagnostic</p>
              <h2 className="h-section">Voir ce que l&apos;œil ne voit pas.</h2>
            </div>
            <p className="lede" style={{ maxWidth: '28em' }}>
              Le parc d’appareils d’ARDI du Patrimoine pour les investigations non destructives, la détection des réseaux et le diagnostic des ouvrages.
            </p>
          </div>
          <div className="equip">
            {EQUIPMENT.map((e, i) => (
              <article className="equip__item reveal" key={e.name}>
                <figure className="equip__img">
                  <img src={e.image} alt={e.name} width={600} height={450} loading="lazy" decoding="async" />
                </figure>
                <span className="equip__n">E.{pad(i + 1)}</span>
                <h3 className="equip__t">{e.name}</h3>
                <p className="equip__d">{e.use}</p>
              </article>
            ))}
            <article className="equip__item equip__item--cta reveal">
              <span className="equip__n">Votre ouvrage</span>
              <h3 className="equip__t">Une investigation à mener&nbsp;?</h3>
              <QuoteButton className="link-arrow" service="Investigations et essais techniques">Demander une intervention <ArrowRight /></QuoteButton>
            </article>
          </div>
        </div>
      </section>

      <section className="section dark-band on-dark">
        <div className="wrap split">
          <div>
            <p className="sheet-label"><b>{n}.B</b> Logiciels techniques</p>
            <h2 className="h-section" style={{ marginTop: '1.25rem' }}>Concevoir, modéliser, calculer.</h2>
          </div>
          <div>
            <SoftwareLogos />
            <p className="softlogos__note">{SOFTWARE_NOTE}.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{n}.C</b> Méthode d&apos;intervention</p>
              <h2 className="h-section">Six étapes, chaque fois.</h2>
            </div>
          </div>
          <ol className="method method--6 method--light">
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

      <section className="brief brief--compact">
        <div className="wrap brief__inner">
          <div>
            <p className="mono">Investigations et essais techniques</p>
            <h2>Besoin d&apos;essais non destructifs ou d&apos;une détection au géoradar&nbsp;?</h2>
          </div>
          <QuoteButton className="btn btn--navy" service="Investigations et essais techniques">Demander une intervention <ArrowRight /></QuoteButton>
        </div>
      </section>

      <SheetNav current="moyens" />
    </>
  );
}

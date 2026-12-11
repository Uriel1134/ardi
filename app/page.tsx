import Lens from '@/components/Lens';
import Portrait from '@/components/Portrait';
import TLink from '@/components/TLink';
import QuoteButton from '@/components/QuoteButton';
import { ArrowRight } from '@/components/Icons';
import { DEPARTMENTS, DIRECTION, ENGAGEMENTS, EQUIPMENT, INDICATORS, METHOD, POLES } from '@/lib/poles';
import SoftwareLogos from '@/components/SoftwareLogos';
import { FALLBACK_IMG, articleHref, company, news, pad, poleHref, projectHref, projectRef, projects, sheet, telHref } from '@/lib/site';

const ROMAN = ['i.', 'ii.', 'iii.', 'iv.'];

export default function HomePage() {
  const featured = projects.slice(0, 3);
  const latest = news.slice(0, 3);
  // Images déjà visibles sur l'accueil : un fond de pôle ne doit pas les répéter.
  const AGENCY_IMG = '/images/projets/villa-r1-sekandji.jpg';
  const shown = new Set<string | undefined>([AGENCY_IMG, ...featured.map((p) => p.coverImage), ...latest.map((n) => n.image)]);
  const pl = (id: Parameters<typeof sheet>[0]) => `PL. ${sheet(id).n}`;

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="wrap">
          <div className="hero__grid">
            <div className="hero__text">
              <div className="hero__meta">
                <span>ARDI du Patrimoine</span>
                <span>Sékandji, Bénin</span>
                <span>6°24′ N — 2°32′ E</span>
              </div>
              <h1 className="h-display">
                L&apos;ingénierie, l&apos;expertise et le conseil au service de la <em>durabilité</em> des ouvrages.
              </h1>
              <p className="hero__kicker">{company.baseline}.</p>
              <p className="lede hero__lede">
                ARDI du Patrimoine accompagne les particuliers, entreprises, promoteurs immobiliers et institutions dans leurs
                projets de construction, de réhabilitation et de gestion du patrimoine bâti. Études techniques, conception,
                diagnostic, contrôle et supervision des travaux&nbsp;: des solutions adaptées aux exigences techniques,
                fonctionnelles et économiques de chaque projet.
              </p>
              <div className="hero__cta">
                <TLink href="/expertises" className="btn btn--gold">Découvrir nos expertises <ArrowRight /></TLink>
                <QuoteButton className="link-arrow">Demander une prestation <ArrowRight /></QuoteButton>
              </div>
            </div>
            <Lens />
          </div>

          {/* Indicateurs : valeurs affichées uniquement après validation (cahier des charges §2.3) */}
          <div className="figures figures--labels">
            {INDICATORS.map((it, i) => (
              <div className="figure reveal" key={it.label}>
                <span className="figure__idx">R.{pad(i + 1)}</span>
                {it.value ? (
                  <span className="figure__num">{it.value}{it.unit ? <small>{it.unit}</small> : null}</span>
                ) : null}
                <p className="figure__label">{it.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="verbs" aria-hidden="true">
        <div className="verbs__track">
          {[0, 1].flatMap((k) =>
            ['Concevoir', 'Calculer', 'Contrôler', 'Diagnostiquer', 'Conseiller'].map((v) => <span key={`${k}-${v}`}>{v}</span>),
          )}
        </div>
      </div>

      {/* ============ AGENCE + ENGAGEMENTS ============ */}
      <section className="section">
        <div className="wrap">
          <p className="sheet-label"><b>{pl('agence')}</b> L&apos;agence</p>
          <div className="home-agency">
            <p className="agency__statement reveal">
              Notre engagement&nbsp;: contribuer à la qualité, à la sécurité, à la durabilité et à la valorisation des ouvrages.{' '}
              <span>Une structure d&apos;ingénierie, d&apos;expertise et de conseil technique, au service des acteurs publics et privés.</span>
            </p>
            <figure className="home-agency__img reveal-mask">
              <img src={AGENCY_IMG} alt="Perspective d'une villa R+1 conçue par ARDI du Patrimoine à Sékandji" loading="lazy" />
            </figure>
          </div>
          <div className="pledge-row">
            {ENGAGEMENTS.map((e, i) => (
              <div className="reveal" key={e.title}>
                <span className="pledge__n">{ROMAN[i]}</span>
                <h3 className="pledge__t">{e.title}</h3>
                <p className="pledge__d">{e.text}</p>
              </div>
            ))}
          </div>
          <p className="home-more"><TLink className="link-arrow" href="/agence">Découvrir l&apos;agence <ArrowRight /></TLink></p>
        </div>
      </section>

      {/* ============ EXPERTISES ============ */}
      <section className="section dark-band on-dark">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{pl('expertises')}</b> Expertises</p>
              <h2 className="h-section">Trois pôles d&apos;ingénierie, un seul interlocuteur technique.</h2>
            </div>
            <p className="lede" style={{ maxWidth: '26em' }}>De la conception à l&apos;accompagnement technique de vos ouvrages.</p>
          </div>
          <div className="poles poles--3">
            {POLES.map((p) => (
              <TLink className="pole reveal" href={poleHref(p.slug)} key={p.id}>
                {shown.has(p.image) ? null : <span className="pole__img"><img src={p.image} alt="" loading="lazy" /></span>}
                <span className="svc__code">{p.code}</span>
                <span className="pole__verb">{p.verb}</span>
                <span className="pole__t">{p.title}</span>
                <span className="pole__d">{p.teaser}</span>
                <span className="pole__a"><ArrowRight /></span>
              </TLink>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MOYENS TECHNIQUES ============ */}
      <section className="section">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{pl('moyens')}</b> Moyens techniques</p>
              <h2 className="h-section">Mesurer avant de conclure.</h2>
            </div>
            <TLink className="link-arrow" href="/moyens">Équipements, logiciels et méthode <ArrowRight /></TLink>
          </div>
          <div className="kit">
            <div className="kit__col">
              <p className="mono kit__title">Équipements d&apos;investigation</p>
              <ul className="kit__list">
                {[0, 3, 5, 6, 9].map((i) => EQUIPMENT[i]).map((e, i) => (
                  <li className="reveal" key={e.name}><span className="mono">E.{pad(i + 1)}</span><b>{e.name}</b><small>{e.use}</small></li>
                ))}
              </ul>
            </div>
            <div className="kit__col">
              <p className="mono kit__title">Logiciels techniques</p>
              <SoftwareLogos className="softlogos--kit" />
            </div>
          </div>
        </div>
      </section>

      {/* ============ RÉFÉRENCES ============ */}
      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{pl('projets')}</b> Références</p>
              <h2 className="h-section">Des missions d&apos;études, de contrôle et de diagnostic.</h2>
            </div>
            <TLink className="link-arrow" href="/projets">Voir le registre des références <ArrowRight /></TLink>
          </div>
          <div className="feat-grid">
            {featured.map((p, i) => (
              <TLink className={`feat${i === 0 ? ' feat--lead' : ''} reveal`} href={projectHref(p)} key={p.id}>
                <div className="feat__img">
                  <img src={p.coverImage || FALLBACK_IMG} alt="" loading="lazy" />
                  <span className="p-card__ref">{projectRef(p)}</span>
                </div>
                <div className="p-card__meta">
                  <span className="mono" style={{ color: 'var(--gold-deep)' }}>{p.type}</span>
                  <span className="mono" style={{ color: 'var(--slate)' }}>{p.location || 'Bénin'}</span>
                </div>
                <h3 className="p-card__title">{p.title}</h3>
              </TLink>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MÉTHODE ============ */}
      <section className="section dark-band on-dark">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{pl('moyens')}.B</b> Méthode d&apos;intervention</p>
              <h2 className="h-section">Six étapes, de l&apos;analyse du besoin aux recommandations.</h2>
            </div>
            <TLink className="link-arrow" style={{ color: 'var(--white)' }} href="/moyens">Notre méthode <ArrowRight /></TLink>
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

      {/* ============ ÉQUIPE ============ */}
      <section className="section">
        <div className="wrap team-split">
          <div>
            <p className="sheet-label"><b>{pl('equipe')}</b> Équipe</p>
            <h2 className="h-section" style={{ marginTop: '1.25rem' }}>Une direction, trois départements techniques.</h2>
            <p className="lede" style={{ marginTop: '1.25rem' }}>
              Études et conception, contrôle et supervision, expertise et diagnostic&nbsp;: chaque mission est confiée au
              département compétent.
            </p>
            <p className="home-more"><TLink className="link-arrow" href="/equipe">Voir l&apos;organisation <ArrowRight /></TLink></p>
          </div>
          <div className="team-strip">
            <figure className="reveal">
              <Portrait person={DIRECTION} code="DG" />
              <figcaption>{DIRECTION.name}<span>Directeur général</span></figcaption>
            </figure>
            {DEPARTMENTS.map((d) => (
              <figure className="reveal" key={d.code}>
                <Portrait person={d.lead} code={`D.${d.code}`} />
                <figcaption>{d.lead.name}<span>Dép. {d.code}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ JOURNAL ============ */}
      <section className="section journal">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>{pl('journal')}</b> Journal</p>
              <h2 className="h-section">Actualités et publications techniques.</h2>
            </div>
            <TLink className="link-arrow" href="/journal">Toutes les publications <ArrowRight /></TLink>
          </div>
          <div className="notes-grid">
            {latest.map((n) => (
              <TLink className="ar-card reveal" href={articleHref(n)} key={n.id}>
                <div className="ar-card__img"><img src={n.image || FALLBACK_IMG} alt="" loading="lazy" /></div>
                <div className="post-meta"><b>{n.category || 'Note'}</b><span>{n.date}</span><span>{n.readTime}</span></div>
                <h3>{n.title}</h3>
              </TLink>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section className="brief">
        <div className="wrap brief__inner">
          <div>
            <p className="mono">{pl('contact')} — Contact</p>
            <h2>Un projet de construction, un bâtiment à inspecter, un ouvrage à diagnostiquer&nbsp;?</h2>
            <p><a href={telHref(company.phones[0])} className="brief__tel">{company.phones.join(' · ')}</a></p>
          </div>
          <TLink className="btn btn--navy" href="/contact">Présenter mon besoin <ArrowRight /></TLink>
        </div>
      </section>
    </>
  );
}

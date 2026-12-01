import Lens from '@/components/Lens';
import TLink from '@/components/TLink';
import QuoteButton from '@/components/QuoteButton';
import Status from '@/components/Status';
import { ArrowRight } from '@/components/Icons';
import { POLES } from '@/lib/poles';
import { FALLBACK_IMG, articleHref, company, news, pad, projectHref, projectRef, projects, telHref } from '@/lib/site';

const TEAM_STRIP = [
  { img: 'photo-1560250097-0b93528c311a', label: 'Direction générale' },
  { img: 'photo-1573496359142-b8d87734a5a2', label: "Bureau d'études" },
  { img: 'photo-1507003211169-0a1dd7228f2d', label: 'Travaux' },
  { img: 'photo-1580489944761-15a19d654956', label: 'Diagnostic' },
];

const METHOD = [
  ['Visite & écoute', "Nous visitons le site et relevons l'existant."],
  ['Études', 'Sol, structure, plans et budget chiffrés.'],
  ['Chantier', 'Un conducteur sur place, un point par semaine.'],
  ['Réception', 'Contrôles, réserves levées, plans remis.'],
  ['Suivi', "Carnet d'entretien et visites périodiques."],
];

export default function HomePage() {
  const featured = projects.slice(0, 3);
  const latest = news.slice(0, 3);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="wrap">
          <div className="hero__grid">
            <div className="hero__text">
              <div className="hero__meta">
                <span>Bureau d&apos;études &amp; entreprise du bâtiment</span>
                <span>Sékandji, Bénin</span>
                <span>6°24′ N — 2°32′ E</span>
              </div>
              <h1 className="h-display">
                Nous concevons aujourd&apos;hui ce qui vous inspire <em>demain.</em>
              </h1>
              <p className="lede hero__lede">
                Études de structure, chantiers, diagnostics de bâtiments fissurés, suivi de parcs immobiliers&nbsp;: une seule
                équipe d&apos;ingénieurs suit votre ouvrage du premier relevé jusqu&apos;à son entretien.
              </p>
              <div className="hero__cta">
                <QuoteButton>Démarrer un projet <ArrowRight /></QuoteButton>
                <TLink href="/projets" className="link-arrow">Parcourir le registre des projets <ArrowRight /></TLink>
              </div>
            </div>
            <Lens />
          </div>

          <div className="figures">
            <div className="figure reveal"><span className="figure__idx">R.01</span><span className="figure__num">45<small>+</small></span><p className="figure__label">projets étudiés, livrés ou en chantier</p></div>
            <div className="figure reveal"><span className="figure__idx">R.02</span><span className="figure__num">10<small>ans</small></span><p className="figure__label">de pratique de l&apos;ingénierie au Bénin</p></div>
            <div className="figure reveal"><span className="figure__idx">R.03</span><span className="figure__num">125&nbsp;000<small>m²</small></span><p className="figure__label">de surfaces auditées et construites</p></div>
            <div className="figure reveal"><span className="figure__idx">R.04</span><span className="figure__num">98<small>%</small></span><p className="figure__label">de clients satisfaits</p></div>
          </div>
        </div>
      </section>

      <div className="verbs" aria-hidden="true">
        <div className="verbs__track">
          {[0, 1].flatMap((k) =>
            ['Concevoir', 'Étudier', 'Réaliser', 'Diagnostiquer', 'Pérenniser'].map((v) => <span key={`${k}-${v}`}>{v}</span>),
          )}
        </div>
      </div>

      {/* ============ PL.01 AGENCE ============ */}
      <section className="section">
        <div className="wrap">
          <p className="sheet-label"><b>PL. 01</b> L&apos;agence</p>
          <div className="home-agency">
            <p className="agency__statement reveal">
              ARDI du Patrimoine accompagne particuliers, promoteurs, entreprises et institutions pendant toute la vie d&apos;un
              bâtiment. <span>De l&apos;étude de sol à la réception, puis bien au-delà.</span>
            </p>
            <figure className="home-agency__img reveal-mask">
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80" alt="Plans d'exécution sur la table du bureau d'études" loading="lazy" />
            </figure>
          </div>
          <div className="pledge-row">
            {[
              ['i.', 'Une qualité qui dure', 'Matériaux contrôlés, ouvrages pensés pour des décennies.'],
              ['ii.', 'Un ingénieur référent', 'Un seul interlocuteur, du devis à la remise des clés.'],
              ['iii.', 'Des délais tenus', 'Planning établi avant le premier coup de pioche.'],
              ['iv.', 'Sécurité et fiabilité', 'Contrôles permanents et conformité vérifiée.'],
            ].map(([n, t, d]) => (
              <div className="reveal" key={n}>
                <span className="pledge__n">{n}</span>
                <h3 className="pledge__t">{t}</h3>
                <p className="pledge__d">{d}</p>
              </div>
            ))}
          </div>
          <p className="home-more"><TLink className="link-arrow" href="/agence">Découvrir l&apos;agence et notre méthode <ArrowRight /></TLink></p>
        </div>
      </section>

      {/* ============ PL.02 EXPERTISES ============ */}
      <section className="section dark-band on-dark">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>PL. 02</b> Expertises</p>
              <h2 className="h-section">Quatre pôles, un seul interlocuteur.</h2>
            </div>
            <p className="lede" style={{ maxWidth: '26em' }}>Du premier croquis à l&apos;entretien, nos pôles suivent le cycle de vie d&apos;un ouvrage.</p>
          </div>
          <div className="poles">
            {POLES.map((p) => (
              <TLink className="pole reveal" href={`/expertises#${p.id}`} key={p.id}>
                <span className="pole__img"><img src={p.image} alt="" loading="lazy" /></span>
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

      {/* ============ PL.03 PROJETS ============ */}
      <section className="section">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>PL. 03</b> Projets</p>
              <h2 className="h-section">Sur nos planches en ce moment.</h2>
            </div>
            <TLink className="link-arrow" href="/projets">Voir les {pad(projects.length)} projets du registre <ArrowRight /></TLink>
          </div>
          <div className="feat-grid">
            {featured.map((p, i) => (
              <TLink className={`feat${i === 0 ? ' feat--lead' : ''} reveal`} href={projectHref(p)} key={p.id}>
                <div className="feat__img">
                  <img src={p.coverImage || FALLBACK_IMG} alt="" loading="lazy" />
                  <span className="p-card__ref">{projectRef(p)}</span>
                </div>
                <div className="p-card__meta">
                  <Status value={p.status} />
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
              <p className="sheet-label"><b>PL. 01.B</b> Méthode</p>
              <h2 className="h-section">Cinq temps, toujours les mêmes.</h2>
            </div>
            <TLink className="link-arrow" style={{ color: 'var(--white)' }} href="/agence">Notre façon de travailler <ArrowRight /></TLink>
          </div>
          <ol className="method">
            {METHOD.map(([t, d], i) => (
              <li className="step reveal" key={t}>
                <span className="step__n">{pad(i + 1)}</span>
                <h3 className="step__t">{t}</h3>
                <p className="step__d">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ PL.04 ÉQUIPE ============ */}
      <section className="section">
        <div className="wrap team-split">
          <div>
            <p className="sheet-label"><b>PL. 04</b> Équipe</p>
            <h2 className="h-section" style={{ marginTop: '1.25rem' }}>Des ingénieurs qui vont sur le chantier.</h2>
            <p className="lede" style={{ marginTop: '1.25rem' }}>
              Ingénieurs, architectes, conducteurs de travaux et diagnostiqueurs, sous le même toit et sur les mêmes dossiers.
            </p>
            <p className="home-more"><TLink className="link-arrow" href="/equipe">Rencontrer l&apos;équipe <ArrowRight /></TLink></p>
          </div>
          <div className="team-strip">
            {TEAM_STRIP.map((m) => (
              <figure className="reveal" key={m.label}>
                <img src={`https://images.unsplash.com/${m.img}?auto=format&fit=crop&w=400&q=80`} alt={m.label} loading="lazy" />
                <figcaption>{m.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PL.05 JOURNAL ============ */}
      <section className="section journal">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>PL. 05</b> Journal</p>
              <h2 className="h-section">Notes de chantier et conseils d&apos;ingénieurs.</h2>
            </div>
            <TLink className="link-arrow" href="/journal">Toutes les notes <ArrowRight /></TLink>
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

      {/* ============ PL.06 CONTACT ============ */}
      <section className="brief">
        <div className="wrap brief__inner">
          <div>
            <p className="mono">PL. 06 — Contact</p>
            <h2>Envoyez-nous vos plans. Un ingénieur vous rappelle sous 24&nbsp;heures ouvrées.</h2>
            <p><a href={telHref(company.phones[0])} className="brief__tel">{company.phones.join(' · ')}</a></p>
          </div>
          <TLink className="btn btn--navy" href="/contact">Décrire mon projet <ArrowRight /></TLink>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TLink from '@/components/TLink';
import QuoteButton from '@/components/QuoteButton';
import { NeighbourNav } from '@/components/SheetNav';
import { ArrowRight } from '@/components/Icons';
import { METHOD, POLES } from '@/lib/poles';
import { FALLBACK_IMG, pad, poleHref, projectHref, projectRef, projects, sheet } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return POLES.map((p) => ({ slug: p.slug }));
}

/** Correspondance pôle → types d'intervention des références */
const REF_TYPES: Record<string, string[]> = {
  'pole-01': ['Études techniques et conception'],
  'pole-02': ['Contrôle et supervision des travaux'],
  'pole-03': ['Expertise et diagnostic', 'Investigations et essais techniques'],
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = POLES.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.title} — Pôle ${p.code}`, description: p.desc };
}

export default async function PolePage({ params }: Params) {
  const { slug } = await params;
  const i = POLES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = POLES[i];
  const prev = POLES[(i - 1 + POLES.length) % POLES.length];
  const next = POLES[(i + 1) % POLES.length];
  const refs = projects.filter((x) => REF_TYPES[p.id]?.includes(x.type));
  const total = p.groups.reduce((s, g) => s + g.items.length, 0);

  return (
    <>
      <section className="pj-head">
        <div className="wrap">
          <p className="crumbs">
            <TLink href="/">Accueil</TLink> / <TLink href="/expertises">{sheet('expertises').n} Expertises</TLink> / <span>Pôle {p.code}</span>
          </p>
          <div className="sheet-head__grid">
            <div>
              <p className="mono" style={{ color: 'var(--gold-deep)', marginBottom: '1rem' }}>{p.verb}</p>
              <h1 className="pj-head__title">{p.title}</h1>
              <p className="lede" style={{ marginTop: '1.5rem' }}>{p.desc}</p>
            </div>
            <span className="sheet-head__num" aria-hidden="true">{p.code}</span>
          </div>
          <dl className="pj-strip pj-strip--4">
            <div><dt>Pôle</dt><dd>{p.code} — {p.short}</dd></div>
            <div><dt>Prestations</dt><dd>{total}</dd></div>
            <div><dt>Livrables</dt><dd>{p.deliverables.length} types de documents</dd></div>
            <div><dt>Demande</dt><dd>Sans engagement</dd></div>
          </dl>
        </div>
      </section>

      <figure className="pj-cover pj-cover--band reveal-mask"><img src={p.image.replace('w=900', 'w=1800')} alt="" /></figure>

      <section className="section">
        <div className="wrap pj-body__grid">
          <div>
            <p className="sheet-label"><b>A</b> Prestations</p>
            <div className="feat-groups">
              {p.groups.map((g, gi) => (
                <div className="feat-group reveal" key={g.title ?? gi}>
                  {g.title ? <h2 className="feat-group__t">{g.title}</h2> : null}
                  <ul className="svc__feats svc__feats--light">
                    {g.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <aside className="pj-specs-stack">
            <div className="spec-sheet pj-specs">
              <div className="spec-sheet__head"><span className="mono">B — Moyens mobilisés</span></div>
              <dl>{p.means.map((m) => <div key={m}><dd>{m}</dd></div>)}</dl>
            </div>
            <div className="spec-sheet pj-specs">
              <div className="spec-sheet__head"><span className="mono">C — Livrables types</span></div>
              <dl>{p.deliverables.map((m) => <div key={m}><dd>{m}</dd></div>)}</dl>
            </div>
            <div className="result" style={{ margin: 0 }}>
              <span className="mono">Pour qui</span>
              <p>{p.audience}</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section dark-band on-dark">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="sheet-label"><b>D</b> Déroulement d&apos;une mission</p>
              <h2 className="h-section">De l&apos;analyse du besoin aux recommandations.</h2>
            </div>
          </div>
          <ol className="method method--6">
            {METHOD.map((m, k) => (
              <li className="step reveal" key={m.title}>
                <span className="step__n">{pad(k + 1)}</span>
                <h3 className="step__t">{m.title}</h3>
                <p className="step__d">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {refs.length ? (
        <section className="section">
          <div className="wrap">
            <div className="section-top">
              <div>
                <p className="sheet-label"><b>E</b> Références du pôle</p>
                <h2 className="h-section">Exemples de missions.</h2>
              </div>
              <TLink className="link-arrow" href="/projets">Toutes les références <ArrowRight /></TLink>
            </div>
            <div className="notes-grid notes-grid--all">
              {refs.map((r) => (
                <TLink className="ar-card reveal" href={projectHref(r)} key={r.id}>
                  <div className="ar-card__img"><img src={r.coverImage || FALLBACK_IMG} alt="" loading="lazy" /></div>
                  <div className="post-meta"><b>{projectRef(r)}</b><span>{r.location}</span></div>
                  <h3>{r.title}</h3>
                </TLink>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="brief brief--compact">
        <div className="wrap brief__inner">
          <div>
            <p className="mono">Pôle {p.code} — {p.short}</p>
            <h2>Présentez-nous votre besoin, nous vous répondons avec une proposition adaptée.</h2>
          </div>
          <QuoteButton className="btn btn--navy" service={p.service}>{p.cta} <ArrowRight /></QuoteButton>
        </div>
      </section>

      <NeighbourNav
        label="Pôles voisins"
        prev={{ n: `Pôle ${prev.code}`, title: prev.short, href: poleHref(prev.slug), preview: prev.image }}
        next={{ n: `Pôle ${next.code}`, title: next.short, href: poleHref(next.slug), preview: next.image }}
        prevLabel="Pôle précédent"
        nextLabel="Pôle suivant"
      />
    </>
  );
}

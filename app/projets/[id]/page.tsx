import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TLink from '@/components/TLink';
import Status from '@/components/Status';
import QuoteButton from '@/components/QuoteButton';
import { NeighbourNav } from '@/components/SheetNav';
import { ArrowRight } from '@/components/Icons';
import { FALLBACK_IMG, pad, projectHref, projectRef, projects, sheet } from '@/lib/site';

type Params = { params: Promise<{ id: string }> };

// Export statique : une page HTML par référence
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === decodeURIComponent(id));
  if (!p) return {};
  return {
    title: `${p.title} — Références`,
    description: p.shortDesc,
    openGraph: { title: p.title, description: p.shortDesc, images: p.coverImage ? [p.coverImage] : undefined },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { id } = await params;
  const i = projects.findIndex((x) => x.id === decodeURIComponent(id));
  if (i < 0) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  // La couverture est déjà affichée en tête de fiche : on ne la répète pas dans les planches.
  const gallery = (p.gallery ?? []).filter((g) => g.url !== p.coverImage);
  const ref = projectRef(p);

  return (
    <>
      <section className="pj-head">
        <div className="wrap">
          <p className="crumbs">
            <TLink href="/">Accueil</TLink> / <TLink href="/projets">{sheet('projets').n} Références</TLink> / <span>{ref}</span>
          </p>
          <div className="pj-head__grid">
            <div>
              <p className="mono" style={{ color: 'var(--gold-deep)', marginBottom: '1rem' }}>{p.type}</p>
              <h1 className="pj-head__title">{p.title}</h1>
            </div>
            <p className="lede">{p.shortDesc}</p>
          </div>
          <dl className="pj-strip">
            <div><dt>Référence</dt><dd>{ref}</dd></div>
            <div><dt>Avancement</dt><dd><Status value={p.status} /></dd></div>
            <div><dt>Localisation</dt><dd>{p.location || 'Bénin'}</dd></div>
            <div><dt>Nature de l&apos;ouvrage</dt><dd>{p.nature || '—'}</dd></div>
            <div>
              <dt>{p.year ? 'Année · maître d’ouvrage' : 'Maître d’ouvrage'}</dt>
              <dd>{p.year ? `${p.year} · ` : ''}{p.client || 'Confidentiel'}</dd>
            </div>
          </dl>
        </div>
      </section>

      <figure className="pj-cover reveal-mask">
        <img src={p.coverImage || FALLBACK_IMG} alt={p.title} />
      </figure>

      <section className="section pj-body">
        <div className="wrap pj-body__grid">
          <div className="pj-body__text">
            <p className="sheet-label"><b>A</b> Mission confiée à ARDI</p>
            <p className="pj-desc">{p.mission}</p>

            <p className="sheet-label" style={{ marginTop: '3rem' }}><b>B</b> Prestations réalisées</p>
            <ul className="svc__feats svc__feats--light" style={{ marginTop: '1.25rem' }}>
              {p.services.map((s) => <li key={s}>{s}</li>)}
            </ul>

            {p.deliverables ? (
              <div className="result">
                <span className="mono">Livrables</span>
                <p>{p.deliverables}</p>
              </div>
            ) : null}
          </div>
          {p.means?.length ? (
            <aside className="spec-sheet pj-specs">
              <div className="spec-sheet__head">
                <span className="mono">C — Moyens techniques mobilisés</span>
                <span className="mono" style={{ color: 'var(--slate)' }}>{ref}</span>
              </div>
              <dl>{p.means.map((m) => <div key={m}><dd>{m}</dd></div>)}</dl>
            </aside>
          ) : null}
        </div>
        {gallery.length ? (
          <div className="wrap">
            <p className="sheet-label" style={{ margin: '4rem 0 1.5rem' }}><b>D</b> Planches</p>
            <div className="plates plates--page">
              {gallery.map((g, k) => (
                <figure className="reveal" key={g.url + k}>
                  <img src={g.url} alt={g.caption || p.title} loading="lazy" />
                  <figcaption><b>Pl. {pad(k + 1)}</b> — {g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section className="brief brief--compact">
        <div className="wrap brief__inner">
          <div>
            <p className="mono">Une mission comparable&nbsp;?</p>
            <h2>Parlons de votre ouvrage avec l&apos;équipe qui a mené cette mission.</h2>
          </div>
          <QuoteButton className="btn btn--navy" subject={`Mission comparable à : ${p.title}`}>
            Demander une prestation <ArrowRight />
          </QuoteButton>
        </div>
      </section>

      <NeighbourNav
        label="Références voisines"
        prev={{ n: projectRef(prev), title: prev.title, href: projectHref(prev), preview: prev.coverImage || FALLBACK_IMG }}
        next={{ n: projectRef(next), title: next.title, href: projectHref(next), preview: next.coverImage || FALLBACK_IMG }}
        prevLabel="Référence précédente"
        nextLabel="Référence suivante"
      />
    </>
  );
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TLink from '@/components/TLink';
import Status from '@/components/Status';
import QuoteButton from '@/components/QuoteButton';
import { NeighbourNav } from '@/components/SheetNav';
import { ArrowRight } from '@/components/Icons';
import { FALLBACK_IMG, pad, projectHref, projectRef, projects } from '@/lib/site';

type Params = { params: Promise<{ id: string }> };

// Export statique : une page HTML par projet, aucune autre adresse acceptée
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === decodeURIComponent(id));
  if (!p) return {};
  return {
    title: `${p.title} — Projets`,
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
  const specs = p.specs ?? [];
  const gallery = p.gallery ?? [];
  const ref = projectRef(p);

  return (
    <>
      <section className="pj-head">
        <div className="wrap">
          <p className="crumbs">
            <TLink href="/">Accueil</TLink> / <TLink href="/projets">03 Projets</TLink> / <span>{ref}</span>
          </p>
          <div className="pj-head__grid">
            <h1 className="pj-head__title">{p.title}</h1>
            <p className="lede">{p.shortDesc}</p>
          </div>
          <dl className="pj-strip">
            <div><dt>Référence</dt><dd>{ref}</dd></div>
            <div><dt>Statut</dt><dd><Status value={p.status} /></dd></div>
            <div><dt>Lieu</dt><dd>{p.location || 'Bénin'}</dd></div>
            <div><dt>Domaine</dt><dd>{p.category}</dd></div>
            <div><dt>Maître d&apos;ouvrage</dt><dd>{p.client || 'Confidentiel'}</dd></div>
          </dl>
        </div>
      </section>

      <figure className="pj-cover reveal-mask">
        <img src={p.coverImage || FALLBACK_IMG} alt={p.title} />
      </figure>

      <section className="section pj-body">
        <div className="wrap pj-body__grid">
          <div className="pj-body__text">
            <p className="sheet-label"><b>A</b> Description</p>
            <p className="pj-desc">{p.fullDesc || p.shortDesc}</p>
            {p.results ? (
              <div className="result">
                <span className="mono">Résultat</span>
                <p>{p.results}</p>
              </div>
            ) : null}
          </div>
          {specs.length ? (
            <aside className="spec-sheet pj-specs">
              <div className="spec-sheet__head">
                <span className="mono">B — Caractéristiques</span>
                <span className="mono" style={{ color: 'var(--slate)' }}>{ref}</span>
              </div>
              <dl>
                {specs.map((s) => (
                  <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
                ))}
              </dl>
            </aside>
          ) : null}
        </div>
        {gallery.length ? (
          <div className="wrap">
            <p className="sheet-label" style={{ margin: '4rem 0 1.5rem' }}><b>C</b> Planches</p>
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
            <p className="mono">Un projet comparable&nbsp;?</p>
            <h2>Parlons de votre ouvrage avec l&apos;équipe qui a mené celui-ci.</h2>
          </div>
          <QuoteButton className="btn btn--navy" subject={`Projet comparable à : ${p.title}`}>
            Demander une étude <ArrowRight />
          </QuoteButton>
        </div>
      </section>

      <NeighbourNav
        label="Projets voisins"
        prev={{ n: projectRef(prev), title: prev.title, href: projectHref(prev), preview: prev.coverImage || FALLBACK_IMG }}
        next={{ n: projectRef(next), title: next.title, href: projectHref(next), preview: next.coverImage || FALLBACK_IMG }}
        prevLabel="Projet précédent"
        nextLabel="Projet suivant"
      />
    </>
  );
}

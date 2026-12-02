import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TLink from '@/components/TLink';
import NewsMeta from '@/components/NewsMeta';
import QuoteButton from '@/components/QuoteButton';
import { ArrowRight } from '@/components/Icons';
import { FALLBACK_IMG, articleHref, news, sheet } from '@/lib/site';

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return news.map((n) => ({ id: n.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const n = news.find((x) => x.id === decodeURIComponent(id));
  if (!n) return {};
  return {
    title: `${n.title} — Journal`,
    description: n.summary,
    openGraph: { title: n.title, description: n.summary, images: n.image ? [n.image] : undefined, type: 'article' },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { id } = await params;
  const n = news.find((x) => x.id === decodeURIComponent(id));
  if (!n) notFound();
  const others = news.filter((x) => x.id !== n.id).slice(0, 2);

  return (
    <>
      <article>
        <header className="ar-head">
          <div className="wrap ar-wrap">
            <p className="crumbs">
              <TLink href="/">Accueil</TLink> / <TLink href="/journal">{sheet('journal').n} Journal</TLink>
            </p>
            <NewsMeta n={n} />
            <h1 className="ar-title">{n.title}</h1>
            {n.summary ? <p className="ar-lede">{n.summary}</p> : null}
          </div>
        </header>
        {n.image ? (
          <figure className="pj-cover pj-cover--article reveal-mask">
            <img src={n.image} alt="" />
          </figure>
        ) : null}
        <div className="wrap ar-wrap">
          <div className="article-body">{n.content || n.summary}</div>
          <div className="ar-sign">
            <span className="mono">Rédigé par le bureau d&apos;études ARDI du Patrimoine</span>
            <QuoteButton className="btn btn--navy btn--sm" subject={`Question suite à la note : ${n.title}`}>
              Poser une question à un ingénieur <ArrowRight />
            </QuoteButton>
          </div>
        </div>
      </article>

      {others.length ? (
        <section className="section ar-more">
          <div className="wrap">
            <p className="sheet-label"><b>{sheet('journal').n}</b> À lire aussi</p>
            <div className="ar-more__grid">
              {others.map((o) => (
                <TLink className="ar-card" href={articleHref(o)} key={o.id}>
                  <div className="ar-card__img"><img src={o.image || FALLBACK_IMG} alt="" loading="lazy" /></div>
                  <NewsMeta n={o} />
                  <h3>{o.title}</h3>
                </TLink>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

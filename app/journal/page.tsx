import type { Metadata } from 'next';
import SheetHead from '@/components/SheetHead';
import SheetNav from '@/components/SheetNav';
import TLink from '@/components/TLink';
import NewsMeta from '@/components/NewsMeta';
import { ArrowRight } from '@/components/Icons';
import { FALLBACK_IMG, articleHref, news, pad, sheet } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Journal — actualités et publications techniques',
  description:
    "Notes de chantier et conseils d'ingénieurs : infiltrations en zone côtière, visites de chantier, entretien et valorisation du patrimoine au Bénin.",
};

export default function JournalPage() {
  const [lead, ...rest] = news;
  return (
    <>
      <SheetHead
        n={sheet('journal').n}
        title={<>Actualités <em>et publications techniques.</em></>}
        lede="Retours d'expérience, conseils techniques et notes de mission de nos ingénieurs."
        strip={[
          { label: 'Notes publiées', value: pad(news.length) },
          { label: 'Rubriques', value: 'Conseils · Contrôle · Patrimoine' },
          { label: 'Rédaction', value: "Bureau d'études" },
          { label: 'Écrit depuis', value: 'Sékandji' },
        ]}
      />

      <section className="section">
        <div className="wrap">
          {lead ? (
            <div className="journal__grid">
              <TLink className="post-lead reveal" href={articleHref(lead)}>
                <div className="post-lead__img"><img src={lead.image || FALLBACK_IMG} alt="" loading="lazy" /></div>
                <NewsMeta n={lead} />
                <h3>{lead.title}</h3>
                <p>{lead.summary}</p>
                <span className="link-arrow" style={{ marginTop: '1.25rem' }}>Lire la note <ArrowRight /></span>
              </TLink>
              <div className="post-list">
                {rest.map((n) => (
                  <TLink className="post-item" href={articleHref(n)} data-preview={n.image || FALLBACK_IMG} key={n.id}>
                    <NewsMeta n={n} />
                    <h4>{n.title}</h4>
                    <p>{n.summary}</p>
                  </TLink>
                ))}
              </div>
            </div>
          ) : (
            <p className="lede">Les prochaines notes de chantier arrivent bientôt.</p>
          )}
        </div>
      </section>

      <SheetNav current="journal" />
    </>
  );
}

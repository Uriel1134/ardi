'use client';

import { useEffect, useState } from 'react';
import TLink from './TLink';
import { ArrowRight, Plus } from './Icons';
import { useSite } from './site-context';
import { POLES } from '@/lib/poles';
import { poleHref } from '@/lib/site';

export default function ServicesAccordion() {
  const { openQuote } = useSite();
  const [open, setOpen] = useState<string>(POLES[0].id);

  // Ouvre le pôle ciblé par l'ancre (#pole-03) et le fait défiler à l'écran
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (POLES.some((p) => p.id === id)) {
        setOpen(id);
        window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  return (
    <div className="svc-list">
      {POLES.map((p) => {
        const isOpen = open === p.id;
        // Aperçu : les premières prestations de chaque groupe
        const highlights = p.groups.flatMap((g) => g.items.slice(0, p.groups.length > 2 ? 2 : 3)).slice(0, 6);
        return (
          <article className={`svc${isOpen ? ' is-open' : ''}`} id={p.id} key={p.id}>
            <button type="button" className="svc__head" aria-expanded={isOpen} data-preview={p.image} onClick={() => setOpen(isOpen ? '' : p.id)}>
              <span className="svc__code">{p.code}</span>
              <span className="svc__verb">{p.verb}</span>
              <span className="svc__title">{p.title}</span>
              <span className="svc__icon"><Plus /></span>
            </button>
            <div className="svc__body">
              <div className="svc__inner">
                <div className="svc__content">
                  <div className="svc__img"><img src={p.image.replace('w=900', 'w=600')} alt="" loading="lazy" /></div>
                  <div className="svc__desc">
                    <p>{p.desc}</p>
                    <div className="svc__actions">
                      <button type="button" className="btn btn--gold btn--sm" onClick={() => openQuote({ service: p.service })}>
                        {p.cta} <ArrowRight />
                      </button>
                      <TLink className="link-arrow svc__more" href={poleHref(p.slug)}>
                        Fiche détaillée du pôle <ArrowRight />
                      </TLink>
                    </div>
                  </div>
                  <ul className="svc__feats">
                    {highlights.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

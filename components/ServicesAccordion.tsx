'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Plus } from './Icons';
import { useSite } from './site-context';
import { POLES } from '@/lib/poles';

export default function ServicesAccordion() {
  const { openQuote } = useSite();
  const [open, setOpen] = useState<string>(POLES[0].id);

  // Ouvre le pôle ciblé par l'ancre (#pole-c) et le fait défiler à l'écran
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
        return (
          <article className={`svc${isOpen ? ' is-open' : ''}`} id={p.id} key={p.id}>
            <button
              type="button"
              className="svc__head"
              aria-expanded={isOpen}
              data-preview={p.image}
              onClick={() => setOpen(isOpen ? '' : p.id)}
            >
              <span className="svc__code">{p.code}</span>
              <span className="svc__verb">{p.verb}</span>
              <span className="svc__title">{p.title}</span>
              <span className="svc__icon"><Plus /></span>
            </button>
            <div className="svc__body">
              <div className="svc__inner">
                <div className="svc__content">
                  <div className="svc__img"><img src={p.image.replace('w=700', 'w=600')} alt="" loading="lazy" /></div>
                  <div className="svc__desc">
                    <p>{p.desc}</p>
                    <button type="button" className="btn btn--gold btn--sm" onClick={() => openQuote({ service: p.service })}>
                      {p.cta} <ArrowRight />
                    </button>
                  </div>
                  <ul className="svc__feats">
                    {p.features.map((f) => <li key={f}>{f}</li>)}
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

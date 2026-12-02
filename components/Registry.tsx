'use client';

import { useEffect, useMemo, useState } from 'react';
import TLink from './TLink';
import Status from './Status';
import { ArrowRight, GridIcon, ListIcon, Search } from './Icons';
import { useSite } from './site-context';
import type { Project } from '@/lib/data';
import { FALLBACK_IMG, pad, projectHref, projectRef } from '@/lib/site';

const TABS = [
  { status: 'Tous', label: 'Tous' },
  { status: 'Réalisé', label: 'Livrés' },
  { status: "En cours d'exécution", label: 'En chantier' },
  { status: 'En étude', label: 'En étude' },
  { status: 'À venir', label: 'À venir' },
];

// Rythme éditorial 7/5 · 4/4/4 · 5/7 ; la dernière rangée incomplète occupe toute la largeur.
const SPANS = [7, 5, 4, 4, 4, 5, 7];
function layoutClasses(n: number): string[] {
  const spans = Array.from({ length: n }, (_, i) => SPANS[i % SPANS.length]);
  let rowStart = 0, sum = 0;
  spans.forEach((s, i) => {
    if (sum + s > 12) { rowStart = i; sum = 0; }
    sum += s;
    if (sum === 12) { rowStart = i + 1; sum = 0; }
  });
  const rest = n - rowStart;
  if (rest > 0) for (let i = rowStart; i < n; i++) spans[i] = 12 / rest;
  return spans.map((s) => (s === 4 ? '' : `w-${s}`));
}

const uniq = (values: (string | undefined)[]) =>
  [...new Set(values.filter(Boolean) as string[])].sort((a, b) => a.localeCompare(b, 'fr'));

export default function Registry({ projects }: { projects: Project[] }) {
  const { go } = useSite();
  const [status, setStatus] = useState('Tous');
  const [category, setCategory] = useState('Toutes');
  const [location, setLocation] = useState('Toutes');
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  // Préférences : statut depuis l'adresse (?statut=Réalisé), vue mémorisée
  useEffect(() => {
    const qs = new URLSearchParams(window.location.search).get('statut');
    if (qs && TABS.some((t) => t.status === qs)) setStatus(qs);
    try { if (localStorage.getItem('ardi.view') === 'list') setView('list'); } catch { /* stockage indisponible */ }
  }, []);
  const changeView = (v: 'grid' | 'list') => {
    setView(v);
    try { localStorage.setItem('ardi.view', v); } catch { /* ignore */ }
  };

  const categories = useMemo(() => uniq(projects.map((p) => p.category)), [projects]);
  const locations = useMemo(() => uniq(projects.map((p) => p.location)), [projects]);

  const list = useMemo(() => {
    const q = search.toLowerCase().trim();
    return projects.filter((p) => {
      if (status !== 'Tous' && p.status !== status) return false;
      if (category !== 'Toutes' && p.category !== category) return false;
      if (location !== 'Toutes' && p.location !== location) return false;
      if (q && ![p.title, p.shortDesc, p.location, p.client, p.category].join(' ').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [projects, status, category, location, search]);

  const reset = () => { setStatus('Tous'); setCategory('Toutes'); setLocation('Toutes'); setSearch(''); };
  const sizes = layoutClasses(list.length);

  return (
    <>
      <p className="sr-only" aria-live="polite">{list.length} projet(s) affiché(s)</p>
      <div className="toolbar">
        <div className="tabs" role="tablist">
          {TABS.map((t) => {
            const n = t.status === 'Tous' ? projects.length : projects.filter((p) => p.status === t.status).length;
            return (
              <button
                key={t.status}
                type="button"
                role="tab"
                aria-selected={status === t.status}
                className={`tab${status === t.status ? ' is-active' : ''}`}
                onClick={() => setStatus(t.status)}
              >
                {t.label}<sup>{pad(n)}</sup>
              </button>
            );
          })}
        </div>
        <div className="toolbar__tools">
          <label className="field-inline">
            <span className="sr-only">Domaine</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Toutes">Tous les domaines</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="field-inline">
            <span className="sr-only">Localisation</span>
            <select value={location} onChange={(e) => setLocation(e.target.value)}>
              <option value="Toutes">Toutes les villes</option>
              {locations.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="field-inline field-inline--search">
            <Search />
            <span className="sr-only">Rechercher</span>
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Projet, client, ville…" />
          </label>
          <div className="view-toggle" role="group" aria-label="Affichage">
            <button type="button" className={view === 'grid' ? 'is-active' : ''} aria-label="Vue grille" onClick={() => changeView('grid')}><GridIcon /></button>
            <button type="button" className={view === 'list' ? 'is-active' : ''} aria-label="Vue liste" onClick={() => changeView('list')}><ListIcon /></button>
          </div>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <strong>Aucun projet ne correspond à ces critères.</strong>
          <p>Élargissez la recherche ou revenez à l&apos;ensemble du registre.</p>
          <button type="button" className="btn btn--line btn--sm" onClick={reset}>Tout afficher</button>
        </div>
      ) : view === 'list' ? (
        <table className="p-table">
          <thead><tr><th>Réf.</th><th>Projet</th><th>Lieu</th><th>Domaine</th><th>Statut</th><th /></tr></thead>
          <tbody>
            {list.map((p) => (
              <tr
                key={p.id}
                className="p-row"
                tabIndex={0}
                data-preview={p.coverImage || FALLBACK_IMG}
                onClick={() => go(projectHref(p))}
                onKeyDown={(e) => { if (e.key === 'Enter') go(projectHref(p)); }}
              >
                <td>{projectRef(p)}</td>
                <td><TLink className="p-row__title" href={projectHref(p)} tabIndex={-1} onClick={(e) => e.stopPropagation()}>{p.title}</TLink></td>
                <td>{p.location || 'Bénin'}</td>
                <td>{p.category}</td>
                <td><Status value={p.status} /></td>
                <td><ArrowRight /></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="p-grid">
          {list.map((p, i) => (
            <TLink key={p.id} className={`p-card ${sizes[i]}`} href={projectHref(p)}>
              <div className="p-card__img">
                <img src={p.coverImage || FALLBACK_IMG} alt="" loading="lazy" />
                <span className="p-card__ref">{projectRef(p)}</span>
                <span className="p-card__open" aria-hidden="true"><ArrowRight /></span>
              </div>
              <div className="p-card__meta">
                <Status value={p.status} />
                <span className="mono" style={{ color: 'var(--slate)' }}>{p.location || 'Bénin'}</span>
              </div>
              <h3 className="p-card__title">{p.title}</h3>
              <p className="p-card__sub">{p.category}</p>
            </TLink>
          ))}
        </div>
      )}
    </>
  );
}

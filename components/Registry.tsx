'use client';

import { useEffect, useMemo, useState } from 'react';
import TLink from './TLink';
import Status from './Status';
import { ArrowRight, GridIcon, ListIcon, Search } from './Icons';
import { useSite } from './site-context';
import { INTERVENTION_TYPES, type Project } from '@/lib/data';
import { FALLBACK_IMG, STATUS, pad, projectHref, projectRef } from '@/lib/site';

/** Onglets : classement par type d'intervention (cahier des charges §5). */
const TABS: { type: string; label: string }[] = [
  { type: 'Tous', label: 'Toutes' },
  { type: INTERVENTION_TYPES[0], label: 'Études & conception' },
  { type: INTERVENTION_TYPES[1], label: 'Contrôle & supervision' },
  { type: INTERVENTION_TYPES[2], label: 'Expertise & diagnostic' },
  { type: INTERVENTION_TYPES[3], label: 'Investigations & essais' },
];
const shortType = (t: string) => TABS.find((x) => x.type === t)?.label ?? t;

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
  const [type, setType] = useState('Tous');
  const [status, setStatus] = useState('Tous');
  const [location, setLocation] = useState('Toutes');
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  // Type depuis l'adresse (?type=…), vue mémorisée
  useEffect(() => {
    const qs = new URLSearchParams(window.location.search).get('type');
    if (qs && TABS.some((t) => t.type === qs)) setType(qs);
    try { if (localStorage.getItem('ardi.view') === 'list') setView('list'); } catch { /* stockage indisponible */ }
  }, []);
  const changeView = (v: 'grid' | 'list') => {
    setView(v);
    try { localStorage.setItem('ardi.view', v); } catch { /* ignore */ }
  };

  const statuses = useMemo(() => uniq(projects.map((p) => p.status)), [projects]);
  const locations = useMemo(() => uniq(projects.map((p) => p.location)), [projects]);

  const list = useMemo(() => {
    const q = search.toLowerCase().trim();
    return projects.filter((p) => {
      if (type !== 'Tous' && p.type !== type) return false;
      if (status !== 'Tous' && p.status !== status) return false;
      if (location !== 'Toutes' && p.location !== location) return false;
      if (q && ![p.title, p.shortDesc, p.location, p.nature, p.mission, p.type, ...(p.services ?? [])].join(' ').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [projects, type, status, location, search]);

  const reset = () => { setType('Tous'); setStatus('Tous'); setLocation('Toutes'); setSearch(''); };
  const sizes = layoutClasses(list.length);

  return (
    <>
      <p className="sr-only" aria-live="polite">{list.length} référence(s) affichée(s)</p>
      <div className="toolbar">
        <div className="tabs" role="tablist" aria-label="Type d'intervention">
          {TABS.map((t) => {
            const n = t.type === 'Tous' ? projects.length : projects.filter((p) => p.type === t.type).length;
            if (n === 0) return null; // pas d'onglet vide
            return (
              <button
                key={t.type}
                type="button"
                role="tab"
                aria-selected={type === t.type}
                className={`tab${type === t.type ? ' is-active' : ''}`}
                onClick={() => setType(t.type)}
              >
                {t.label}<sup>{pad(n)}</sup>
              </button>
            );
          })}
        </div>
        <div className="toolbar__tools">
          <label className="field-inline">
            <span className="sr-only">Avancement</span>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Tous">Tout avancement</option>
              {statuses.map((s) => <option key={s} value={s}>{STATUS[s]?.label ?? s}</option>)}
            </select>
          </label>
          <label className="field-inline">
            <span className="sr-only">Localisation</span>
            <select value={location} onChange={(e) => setLocation(e.target.value)}>
              <option value="Toutes">Toutes les localités</option>
              {locations.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="field-inline field-inline--search">
            <Search />
            <span className="sr-only">Rechercher</span>
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Mission, ouvrage, ville…" />
          </label>
          <div className="view-toggle" role="group" aria-label="Affichage">
            <button type="button" className={view === 'grid' ? 'is-active' : ''} aria-label="Vue grille" onClick={() => changeView('grid')}><GridIcon /></button>
            <button type="button" className={view === 'list' ? 'is-active' : ''} aria-label="Vue liste" onClick={() => changeView('list')}><ListIcon /></button>
          </div>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <strong>Aucune référence ne correspond à ces critères.</strong>
          <p>Élargissez la recherche ou revenez à l&apos;ensemble du registre.</p>
          <button type="button" className="btn btn--line btn--sm" onClick={reset}>Tout afficher</button>
        </div>
      ) : view === 'list' ? (
        <table className="p-table">
          <thead><tr><th>Réf.</th><th>Référence</th><th>Lieu</th><th>Intervention</th><th>Avancement</th><th /></tr></thead>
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
                <td>{shortType(p.type)}</td>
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
                <span className="mono" style={{ color: 'var(--gold-deep)' }}>{shortType(p.type)}</span>
                <span className="mono" style={{ color: 'var(--slate)' }}>{p.location || 'Bénin'}</span>
              </div>
              <h3 className="p-card__title">{p.title}</h3>
              <p className="p-card__sub"><Status value={p.status} /></p>
            </TLink>
          ))}
        </div>
      )}
    </>
  );
}

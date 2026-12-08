import { DATA, type Project, type NewsItem } from './data';
import { POLES } from './poles';

export const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1541888946425-d0fbb1861564?auto=format&fit=crop&w=1200&q=80';

/** Les planches du site (numérotation façon dossier de plans). */
export const SHEETS = [
  { id: 'agence', n: '01', title: "L'agence", href: '/agence' },
  { id: 'expertises', n: '02', title: 'Expertises', href: '/expertises' },
  { id: 'moyens', n: '03', title: 'Moyens', href: '/moyens' },
  { id: 'projets', n: '04', title: 'Références', href: '/projets' },
  { id: 'equipe', n: '05', title: 'Équipe', href: '/equipe' },
  { id: 'journal', n: '06', title: 'Journal', href: '/journal' },
  { id: 'contact', n: '07', title: 'Contact', href: '/contact' },
] as const;

export type Sheet = (typeof SHEETS)[number];
export const HOME_SHEET = { id: 'accueil', n: '00', title: 'Accueil', href: '/' } as const;
export const SHEET_COUNT = String(SHEETS.length).padStart(2, '0');
export const sheet = (id: Sheet['id']) => SHEETS.find((s) => s.id === id)!;

/** Planche correspondant à une adresse (en-tête, cartouche, transition). */
export function sheetForPath(pathname: string): { id: string; n: string; title: string } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return HOME_SHEET;
  const pole = POLES.find((p) => clean === `/expertises/${p.slug}`);
  if (pole) return { id: 'expertises', n: sheet('expertises').n, title: `Pôle ${pole.code}` };
  if (/^\/projets\/.+/.test(clean)) return { id: 'projets', n: sheet('projets').n, title: 'Fiche référence' };
  if (/^\/journal\/.+/.test(clean)) return { id: 'journal', n: sheet('journal').n, title: 'Journal' };
  if (clean === '/mentions-legales') return { id: 'legal', n: '—', title: 'Mentions légales' };
  const s = SHEETS.find((x) => clean === x.href);
  return s ?? { id: 'autre', n: '—', title: 'ARDI du Patrimoine' };
}

export const pad = (n: number, l = 2) => String(n).padStart(l, '0');

export const STATUS: Record<string, { cls: string; label: string }> = {
  'Réalisé': { cls: 'done', label: 'Mission achevée' },
  "En cours d'exécution": { cls: 'live', label: 'En cours' },
  'En étude': { cls: 'study', label: 'En étude' },
  'À venir': { cls: 'next', label: 'À venir' },
};

export const projects: Project[] = DATA.projects;
export const news: NewsItem[] = DATA.news;
export const company = DATA.company;

export const projectRef = (p: Project) => `N° ${pad(projects.findIndex((x) => x.id === p.id) + 1, 3)}`;
export const projectHref = (p: Project) => `/projets/${encodeURIComponent(p.id)}`;
export const articleHref = (n: NewsItem) => `/journal/${encodeURIComponent(n.id)}`;
export const poleHref = (slug: string) => `/expertises/${slug}`;

export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, '')}`;
export const waNumber = () => company.whatsapp.replace(/\D/g, '');

import { DATA, type Project, type NewsItem } from './data';

export const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1541888946425-d0fbb1861564?auto=format&fit=crop&w=1200&q=80';

/** Les six planches du site (numérotation façon dossier de plans). */
export const SHEETS = [
  { id: 'agence', n: '01', title: "L'agence", href: '/agence' },
  { id: 'expertises', n: '02', title: 'Expertises', href: '/expertises' },
  { id: 'projets', n: '03', title: 'Projets', href: '/projets' },
  { id: 'equipe', n: '04', title: 'Équipe', href: '/equipe' },
  { id: 'journal', n: '05', title: 'Journal', href: '/journal' },
  { id: 'contact', n: '06', title: 'Contact', href: '/contact' },
] as const;

export type Sheet = (typeof SHEETS)[number];
export const HOME_SHEET = { id: 'accueil', n: '00', title: 'Accueil', href: '/' } as const;

/** Planche correspondant à une adresse (pour l'en-tête, le cartouche et la transition). */
export function sheetForPath(pathname: string): { id: string; n: string; title: string } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return HOME_SHEET;
  if (/^\/projets\/.+/.test(clean)) return { id: 'projets', n: '03', title: 'Fiche projet' };
  if (/^\/journal\/.+/.test(clean)) return { id: 'journal', n: '05', title: 'Journal' };
  const s = SHEETS.find((x) => clean === x.href);
  return s ?? { id: 'autre', n: '—', title: 'ARDI du Patrimoine' };
}

export const pad = (n: number, l = 2) => String(n).padStart(l, '0');

export const STATUS: Record<string, { cls: string; label: string }> = {
  'Réalisé': { cls: 'done', label: 'Livré' },
  "En cours d'exécution": { cls: 'live', label: 'En chantier' },
  'En étude': { cls: 'study', label: 'En étude' },
  'À venir': { cls: 'next', label: 'À venir' },
};

export const projects: Project[] = DATA.projects;
export const news: NewsItem[] = DATA.news;
export const company = DATA.company;

export const projectRef = (p: Project) => `N° ${pad(projects.findIndex((x) => x.id === p.id) + 1, 3)}`;
export const projectHref = (p: Project) => `/projets/${encodeURIComponent(p.id)}`;
export const articleHref = (n: NewsItem) => `/journal/${encodeURIComponent(n.id)}`;

export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, '')}`;
export const waNumber = () => company.whatsapp.replace(/\D/g, '');

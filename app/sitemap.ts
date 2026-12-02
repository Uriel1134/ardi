import type { MetadataRoute } from 'next';
import { POLES } from '@/lib/poles';
import { SHEETS, articleHref, news, poleHref, projectHref, projects } from '@/lib/site';

export const dynamic = 'force-static';

const base = (process.env.NEXT_PUBLIC_SITE_URL || process.env.CF_PAGES_URL || 'http://localhost:3000').replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    ...SHEETS.map((s) => s.href),
    ...POLES.map((p) => poleHref(p.slug)),
    ...projects.map(projectHref),
    ...news.map(articleHref),
    '/mentions-legales',
  ];
  return paths.map((p) => ({ url: `${base}${p === '/' ? '' : p}`, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}

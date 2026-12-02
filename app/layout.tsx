import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Montserrat } from 'next/font/google';
import SiteShell from '@/components/SiteShell';
import './globals.css';

const sans = Montserrat({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

// Adresse publique du site (aperçus réseaux sociaux). Cloudflare Pages fournit CF_PAGES_URL au build ;
// NEXT_PUBLIC_SITE_URL permet de forcer le domaine définitif.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.CF_PAGES_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ARDI du Patrimoine — Bureau d'études, construction et expertise du bâtiment au Bénin",
    template: '%s — ARDI du Patrimoine',
  },
  description:
    "ARDI du Patrimoine conçoit, étudie, construit et entretient des bâtiments au Bénin : études techniques et ingénierie, travaux, expertise et diagnostic immobilier, gestion du patrimoine.",
  icons: { icon: '/images/logo-color.png' },
  openGraph: {
    title: 'ARDI du Patrimoine — Concevoir, étudier, réaliser',
    description: "Bureau d'études et entreprise du bâtiment basée à Sékandji, Bénin.",
    images: ['/images/logo-color.png'],
    locale: 'fr_FR',
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#0c3f5c' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Active les animations d'apparition uniquement si JavaScript est disponible */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

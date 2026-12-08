import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Montserrat } from 'next/font/google';
import SiteShell from '@/components/SiteShell';
import { DATA } from '@/lib/data';
import './globals.css';

const sans = Montserrat({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

// Adresse publique du site (aperçus réseaux sociaux). Cloudflare Pages fournit CF_PAGES_URL au build ;
// NEXT_PUBLIC_SITE_URL permet de forcer le domaine définitif.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.CF_PAGES_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ARDI du Patrimoine — Bureau d'études génie civil et expertise bâtiment au Bénin",
    template: '%s — ARDI du Patrimoine',
  },
  description:
    "Bureau d'études génie civil au Bénin : études techniques et calcul de structures, contrôle et supervision des travaux, expertise bâtiment, diagnostic structurel, investigations et essais non destructifs.",
  keywords: [
    "bureau d'études génie civil Bénin",
    'expertise bâtiment Bénin',
    'diagnostic structurel bâtiment',
    'contrôle et supervision des travaux',
    'calcul de structures béton armé',
    'essais non destructifs béton',
    'géoradar Bénin',
    'Cotonou',
    'Sékandji',
  ],
  icons: { icon: '/images/logo-color.png' },
  openGraph: {
    title: "ARDI du Patrimoine — L'ingénierie, l'expertise et le conseil au service de la durabilité des ouvrages",
    description: "Bureau d'études, d'ingénierie et d'expertise du bâtiment et des ouvrages de génie civil, Sékandji, Bénin.",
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
        {/* Fiche d'entreprise pour les moteurs de recherche */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: DATA.company.name,
              description: DATA.company.baseline,
              slogan: DATA.company.signature,
              url: siteUrl,
              logo: `${siteUrl}/images/logo-color.png`,
              telephone: DATA.company.phones[0],
              email: DATA.company.email,
              address: { '@type': 'PostalAddress', streetAddress: 'Sékandji Maison / EHOUMI C/449', addressLocality: 'Sèmè-Podji', addressCountry: 'BJ' },
              areaServed: ['Bénin', 'Afrique de l’Ouest'],
              knowsAbout: ['Génie civil', 'Calcul de structures', 'Contrôle et supervision des travaux', 'Diagnostic structurel', 'Essais non destructifs'],
            }),
          }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

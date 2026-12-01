import type { NextConfig } from 'next';

/**
 * Export 100 % statique : `next build` produit le dossier `out/`,
 * servi tel quel par Cloudflare Pages (aucun serveur à maintenir).
 * L'admin et le formulaire passeront plus tard par Supabase, côté navigateur.
 */
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
  poweredByHeader: false,
};

export default nextConfig;

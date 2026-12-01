import TLink from '@/components/TLink';
import { ArrowRight } from '@/components/Icons';

export default function NotFound() {
  return (
    <header className="sheet-head" style={{ paddingBottom: 'clamp(4rem,8vw,7rem)' }}>
      <div className="wrap">
        <p className="crumbs"><TLink href="/">Accueil</TLink> / Planche introuvable</p>
        <div className="sheet-head__grid">
          <div>
            <h1 className="sheet-head__title">Cette planche <em>n&apos;existe pas.</em></h1>
            <p className="lede">La page a peut-être été déplacée. Reprenez depuis le sommaire du dossier.</p>
            <p style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <TLink className="btn btn--navy" href="/">Retour à l&apos;accueil <ArrowRight /></TLink>
              <TLink className="link-arrow" href="/projets">Voir les projets <ArrowRight /></TLink>
            </p>
          </div>
          <span className="sheet-head__num" aria-hidden="true">404</span>
        </div>
      </div>
    </header>
  );
}

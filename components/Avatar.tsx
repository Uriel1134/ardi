/**
 * Avatars de l'équipe : une planche quadrillée bleu nuit et un pictogramme au trait par métier.
 * Remplacent les photos de banque d'images en attendant de vrais portraits de l'équipe.
 */
export type AvatarKind = 'direction' | 'etudes' | 'travaux' | 'diagnostic';

const META: Record<AvatarKind, { code: string; label: string }> = {
  direction: { code: 'DG', label: 'Direction générale' },
  etudes: { code: 'BE', label: "Bureau d'études" },
  travaux: { code: 'TX', label: 'Travaux' },
  diagnostic: { code: 'DX', label: 'Diagnostic' },
};

function Drawing({ kind }: { kind: AvatarKind }) {
  switch (kind) {
    // Façade d'immeuble en élévation
    case 'direction':
      return (
        <>
          <path d="M14 100h92" />
          <rect x="36" y="24" width="48" height="76" />
          <path d="M36 38h48M36 52h48M36 66h48M36 80h48" opacity=".35" />
          {[30, 44, 58, 72].map((y) => (
            <g key={y}>
              <rect x="42" y={y - 3} width="8" height="6" />
              <rect x="56" y={y - 3} width="8" height="6" />
              <rect x="70" y={y - 3} width="8" height="6" />
            </g>
          ))}
          <rect x="54" y="86" width="12" height="14" className="av-gold" />
          <path d="M60 24V12" />
          <path d="M60 12h12l-3 4 3 4H60" className="av-gold" />
        </>
      );
    // Équerre et compas
    case 'etudes':
      return (
        <>
          <path d="M22 98V42l56 56Z" />
          <path d="M31 89V64l25 25Z" className="av-gold" />
          <path d="M22 54h5M22 66h5M22 78h5M34 98v-5M46 98v-5M58 98v-5" opacity=".6" />
          <circle cx="82" cy="24" r="4.5" />
          <path d="M82 28.5 70 92M82 28.5 96 90" />
          <path d="M73 66q9 6 19 0" className="av-gold" />
          <path d="M96 90l-1.5 6M70 92l-1 5" />
        </>
      );
    // Casque de chantier
    case 'travaux':
      return (
        <>
          {/* Calotte */}
          <path d="M30 76c0-25 13-40 30-40s30 15 30 40" />
          {/* Nervure centrale et arêtes */}
          <path d="M54 37.5c-2 12-2 26-1 38.5M66 37.5c2 12 2 26 1 38.5" className="av-gold" />
          {/* Visière avant, courbée */}
          <path d="M14 76h92c0 5-4 8-10 8H24c-6 0-10-3-10-8Z" />
          {/* Bandeau intérieur */}
          <path d="M34 84c3 6 9 9 26 9s23-3 26-9" opacity=".45" />
          {/* Fixation de lampe */}
          <rect x="55" y="54" width="10" height="7" rx="1.5" className="av-gold" />
        </>
      );
    // Loupe sur mur fissuré
    case 'diagnostic':
      return (
        <>
          <rect x="18" y="22" width="64" height="64" />
          <path d="M18 38h64M18 54h64M18 70h64M34 22v16M58 22v16M26 38v16M50 38v16M74 38v16M34 54v16M58 54v16M26 70v16M50 70v16M74 70v16" opacity=".3" />
          <path d="M50 22l-6 14 9 10-7 13 9 11-4 16" className="av-gold" />
          <circle cx="76" cy="72" r="17" style={{ fill: 'var(--navy-ink)' }} />
          <path d="M88 84l14 14" strokeWidth={5} strokeLinecap="round" />
          <path d="M68 66q6-6 13 0" opacity=".6" />
        </>
      );
  }
}

export default function Avatar({ kind, className = '' }: { kind: AvatarKind; className?: string }) {
  const m = META[kind];
  return (
    <div className={`avatar ${className}`} role="img" aria-label={`Pictogramme : ${m.label}`}>
      <span className="avatar__code">{m.code}</span>
      <span className="avatar__scale">Éch. 1:50</span>
      <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true">
        <Drawing kind={kind} />
      </svg>
    </div>
  );
}

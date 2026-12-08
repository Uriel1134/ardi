/**
 * Avatars illustrés de l'équipe (bustes en illustration plate, aux couleurs du site),
 * sur fond de planche quadrillée. Remplacent les photos de banque d'images
 * en attendant de vrais portraits de l'équipe.
 */
export type AvatarKind = 'direction' | 'etudes' | 'controle' | 'diagnostic';

const META: Record<AvatarKind, { code: string; label: string }> = {
  direction: { code: 'DG', label: 'Direction générale' },
  etudes: { code: 'D.01', label: 'Études techniques et conception' },
  controle: { code: 'D.02', label: 'Contrôle et supervision' },
  diagnostic: { code: 'D.03', label: 'Expertise et diagnostic' },
};

const C = {
  navy: '#0c3f5c',
  navyDark: '#082c41',
  ink: '#061e2c',
  gold: '#daaf08',
  goldDark: '#b8930a',
  white: '#f5f4f0',
  slate: '#4b5a6b',
  hair: '#1a1210',
};

/** Tête, cou et visage communs ; seules la teinte et l'expression varient. */
function Face({ skin, shade, smile = true }: { skin: string; shade: string; smile?: boolean }) {
  return (
    <>
      {/* Oreilles */}
      <ellipse cx="38" cy="72" rx="4.5" ry="6.5" fill={shade} />
      <ellipse cx="82" cy="72" rx="4.5" ry="6.5" fill={shade} />
      {/* Visage */}
      <ellipse cx="60" cy="70" rx="22" ry="26" fill={skin} />
      {/* Yeux, sourcils, nez, bouche */}
      <ellipse cx="51.5" cy="71" rx="2.2" ry="2.6" fill={C.ink} />
      <ellipse cx="68.5" cy="71" rx="2.2" ry="2.6" fill={C.ink} />
      <path d="M46.5 64.5q5-3 10 0M63.5 64.5q5-3 10 0" stroke={C.ink} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M58 76q2 4 4 0" stroke={shade} strokeWidth="2" strokeLinecap="round" fill="none" />
      {smile ? (
        <path d="M52.5 84q7.5 6 15 0" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M54 85.5h12" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
      )}
    </>
  );
}

function Figure({ kind }: { kind: AvatarKind }) {
  switch (kind) {
    /* Direction générale : costume, cravate dorée, lunettes */
    case 'direction':
      return (
        <>
          <path d="M49 98h22v26H49z" fill="#663d24" />
          <path d="M14 160c0-28 18-42 46-42s46 14 46 42Z" fill={C.navy} />
          <path d="M48 118l12 24 12-24Z" fill={C.white} />
          <path d="M57 124h6l2 6-5 22-5-22Z" fill={C.gold} />
          <path d="M48 118l-10 6 14 30 6-12ZM72 118l10 6-14 30-6-12Z" fill={C.navyDark} />
          <g transform="translate(0 12)">
          <Face skin="#7a4b2e" shade="#663d24" />
          {/* Cheveux courts */}
          <path d="M37.5 66c-1-17 9.5-25 22.5-25s23.5 8 22.5 25c-3-9-10-13-22.5-13S40.5 57 37.5 66Z" fill={C.hair} />
          {/* Lunettes */}
          <g stroke={C.ink} strokeWidth="1.8" fill="none">
            <rect x="44" y="65.5" width="14" height="11" rx="3" />
            <rect x="62" y="65.5" width="14" height="11" rx="3" />
            <path d="M58 70h4M44 69l-5-1M76 69l5-1" />
          </g>
          </g>
        </>
      );

    /* Bureau d'études : chignon, lunettes rondes, veste ardoise */
    case 'etudes':
      return (
        <>
          <path d="M49 98h22v26H49z" fill="#4d2e1a" />
          <path d="M14 160c0-28 18-42 46-42s46 14 46 42Z" fill={C.slate} />
          <path d="M47 118c3 10 7 16 13 16s10-6 13-16Z" fill={C.white} />
          <path d="M47 118l-9 6 12 36h4ZM73 118l9 6-12 36h-4Z" fill="#3d4a59" />
          <circle cx="60" cy="146" r="2" fill={C.gold} />
          <g transform="translate(0 12)">
          {/* Chignon et cheveux tirés */}
          <circle cx="60" cy="38" r="11" fill={C.hair} />
          <Face skin="#5c3720" shade="#4d2e1a" />
          <path d="M37 70c-2-19 9-28 23-28s25 9 23 28c-3-11-11-17-23-17s-20 6-23 17Z" fill={C.hair} />
          {/* Boucles d'oreilles */}
          <circle cx="37.5" cy="80" r="2" fill={C.gold} />
          <circle cx="82.5" cy="80" r="2" fill={C.gold} />
          {/* Lunettes rondes */}
          <g stroke={C.gold} strokeWidth="1.8" fill="none">
            <circle cx="51.5" cy="71" r="6.5" />
            <circle cx="68.5" cy="71" r="6.5" />
            <path d="M58 70.5h4" />
          </g>
          </g>
        </>
      );

    /* Contrôle et supervision : casque, gilet haute visibilité, barbe courte */
    case 'controle':
      return (
        <>
          <path d="M49 98h22v26H49z" fill="#58351e" />
          <path d="M14 160c0-28 18-42 46-42s46 14 46 42Z" fill={C.navyDark} />
          {/* Gilet haute visibilité */}
          <path d="M24 160c0-22 10-34 26-39l6 39ZM96 160c0-22-10-34-26-39l-6 39Z" fill={C.gold} />
          <path d="M27 140h25M68 140h25M25 150h28M67 150h28" stroke={C.white} strokeWidth="3" />
          <path d="M52 119l8 10 8-10" stroke={C.white} strokeWidth="2.5" fill="none" />
          <g transform="translate(0 12)">
          <Face skin="#6b4226" shade="#58351e" />
          {/* Barbe courte */}
          <path d="M39 76c1 14 9 22 21 22s20-8 21-22c-2 6-6 9-9 9-3-3-7-4-12-4s-9 1-12 4c-3 0-7-3-9-9Z" fill={C.hair} opacity=".92" />
          <path d="M52.5 86.5q7.5 4.5 15 0" stroke="#e9d9c8" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Casque de chantier */}
          <path d="M35 58c0-17 11-27 25-27s25 10 25 27Z" fill={C.white} />
          <path d="M56 31.5c-1 8-1 18 0 26.5M64 31.5c1 8 1 18 0 26.5" stroke={C.goldDark} strokeWidth="2.5" fill="none" />
          <path d="M29 57h62c0 4-3 6-7 6H36c-4 0-7-2-7-6Z" fill="#dcdad3" />
          </g>
        </>
      );

    /* Diagnostic : cheveux naturels, polo avec badge, lunettes de protection relevées */
    case 'diagnostic':
      return (
        <>
          <path d="M49 98h22v26H49z" fill="#744a30" />
          <path d="M14 160c0-28 18-42 46-42s46 14 46 42Z" fill={C.navy} />
          <path d="M45 119l15 13 15-13-3-3H48Z" fill={C.gold} />
          <path d="M60 132v28" stroke={C.navyDark} strokeWidth="2" />
          <circle cx="60" cy="140" r="1.6" fill={C.navyDark} />
          <circle cx="60" cy="149" r="1.6" fill={C.navyDark} />
          {/* Badge */}
          <rect x="74" y="134" width="14" height="10" rx="1.5" fill={C.white} />
          <path d="M77 138h8M77 141h5" stroke={C.navy} strokeWidth="1.4" />
          <g transform="translate(0 12)">
          {/* Cheveux naturels (volume) */}
          <g fill={C.hair}>
            <circle cx="60" cy="44" r="21" />
            <circle cx="41" cy="54" r="13" />
            <circle cx="79" cy="54" r="13" />
            <circle cx="38" cy="70" r="9" />
            <circle cx="82" cy="70" r="9" />
          </g>
          <Face skin="#8a5a3b" shade="#744a30" />
          <path d="M40 62c4-10 11-14 20-14s16 4 20 14c-6-5-13-7-20-7s-14 2-20 7Z" fill={C.hair} />
          {/* Lunettes de protection relevées */}
          <path d="M42 51c4-3 10-5 18-5s14 2 18 5l-2 6c-4-2-9-3-16-3s-12 1-16 3Z" fill={C.gold} opacity=".9" />
          <path d="M45 51.5c4-2 9-3 15-3s11 1 15 3" stroke={C.white} strokeWidth="1.2" fill="none" opacity=".7" />
          </g>
        </>
      );
  }
}

export default function Avatar({ kind, className = '' }: { kind: AvatarKind; className?: string }) {
  const m = META[kind];
  return (
    <div className={`avatar ${className}`} role="img" aria-label={`Illustration : ${m.label}`}>
      <span className="avatar__code">{m.code}</span>
      <span className="avatar__scale">Éch. 1:50</span>
      <svg viewBox="0 0 120 160" aria-hidden="true">
        <Figure kind={kind} />
      </svg>
    </div>
  );
}

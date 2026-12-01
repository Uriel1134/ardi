/** Les quatre pôles d'expertise (cycle de vie d'un ouvrage). */
export interface Pole {
  id: string;
  code: 'A' | 'B' | 'C' | 'D';
  verb: string;
  title: string;
  service: string; // valeur envoyée dans les demandes de devis
  teaser: string;
  desc: string;
  cta: string;
  image: string;
  features: string[];
}

const img = (id: string, w = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const POLES: Pole[] = [
  {
    id: 'pole-a',
    code: 'A',
    verb: 'Concevoir · Étudier',
    title: 'Études techniques & ingénierie',
    service: 'Études Techniques & Ingénierie',
    teaser: 'Plans, structure béton armé, faisabilité, permis de construire.',
    desc: "Conception architecturale, calcul des structures et montage des dossiers administratifs. Nous chiffrons la faisabilité avant que vous n'engagiez le moindre franc.",
    cta: 'Demander une étude',
    image: img('photo-1503387762-592deb58ef4e'),
    features: [
      'Plans architecturaux 2D et maquettes 3D',
      'Descente de charges et dimensionnement béton armé',
      'Études de faisabilité technique et financière',
      'Dossiers de permis de construire et CCTP',
      "Assistance à maîtrise d'ouvrage",
    ],
  },
  {
    id: 'pole-b',
    code: 'B',
    verb: 'Réaliser',
    title: 'Construction & travaux',
    service: 'Construction & Travaux',
    teaser: 'Gros œuvre, second œuvre, réhabilitation, pilotage de chantier.',
    desc: "Bâtiments neufs, extensions et réhabilitations lourdes. Nos conducteurs de travaux coordonnent les corps d'état et vous rendent compte à chaque jalon.",
    cta: 'Demander un chiffrage',
    image: img('photo-1541888946425-d0fbb1861564'),
    features: [
      'Bâtiments résidentiels, tertiaires et commerciaux',
      'Gros œuvre : fondations, élévation, dalles, étanchéité',
      'Second œuvre et finitions',
      'Réhabilitation, rénovation, extension',
      'Ordonnancement, pilotage et coordination (OPC)',
    ],
  },
  {
    id: 'pole-c',
    code: 'C',
    verb: 'Diagnostiquer',
    title: 'Expertise & diagnostic immobilier',
    service: 'Expertise & Diagnostic Immobilier',
    teaser: 'Fissures, humidité, infiltrations, pathologies du béton.',
    desc: "Une fissure, une tache d'humidité, un plancher qui fléchit ? Nous trouvons la cause avant de proposer un remède, puis chiffrons la réparation.",
    cta: 'Demander une expertise',
    image: img('photo-1581092160607-ee22621dd758'),
    features: [
      'Expertise des bâtiments fissurés ou affaissés',
      'Pathologies du béton et corrosion des armatures',
      "Recherche d'infiltrations et d'humidité",
      'Préconisations de reprise chiffrées',
    ],
  },
  {
    id: 'pole-d',
    code: 'D',
    verb: 'Pérenniser',
    title: 'Gestion & valorisation du patrimoine',
    service: 'Gestion & Valorisation du Patrimoine',
    teaser: 'Carnet de santé, entretien préventif, audits, conseil.',
    desc: "Un bâtiment bien entretenu se revend mieux et coûte moins cher. Nous tenons son carnet de santé et planifions les interventions avant qu'elles deviennent urgentes.",
    cta: 'Parler de votre parc',
    image: img('photo-1486406146926-c627a92ad1ab'),
    features: [
      'Gestion technique des actifs immobiliers',
      "Plans d'entretien préventif et carnets de santé",
      'Audits énergétiques et mises en conformité',
      'Conseil aux investisseurs et propriétaires',
    ],
  },
];

export const SERVICE_OPTIONS = [
  { value: 'Études Techniques & Ingénierie', label: 'Étude & conception' },
  { value: 'Construction & Travaux', label: 'Construction' },
  { value: 'Expertise & Diagnostic Immobilier', label: 'Expertise / diagnostic' },
  { value: 'Gestion & Valorisation du Patrimoine', label: 'Gestion de patrimoine' },
  { value: 'Autre demande', label: 'Autre' },
];

/**
 * Contenu éditorial issu du cahier des charges « Corrections et amélioration du site web ».
 * ARDI est présentée comme une structure d'ingénierie, d'expertise et de conseil technique.
 */

/* ------------------------------------------------------------------ */
/* Pôles d'expertise (§3)                                              */
/* ------------------------------------------------------------------ */
export interface Pole {
  id: string;          // ancre sur la page Expertises
  slug: string;        // fiche détaillée /expertises/[slug]
  code: '01' | '02' | '03';
  verb: string;
  title: string;
  short: string;       // titre court (cartes, pied de page)
  service: string;     // valeur envoyée dans les demandes
  teaser: string;
  desc: string;
  cta: string;
  image: string;
  /** Prestations, éventuellement regroupées */
  groups: { title?: string; items: string[] }[];
  /** Moyens techniques habituellement mobilisés */
  means: string[];
  /** Livrables types */
  deliverables: string[];
  /** Pour qui en priorité */
  audience: string;
}

const img = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const POLES: Pole[] = [
  {
    id: 'pole-01',
    slug: 'etudes-techniques-ingenierie',
    code: '01',
    verb: 'Concevoir · Calculer',
    title: 'Études techniques et ingénierie',
    short: 'Études & ingénierie',
    service: 'Études techniques et conception',
    teaser: 'Faisabilité, conception, calcul de structures, plans d’exécution, métrés.',
    desc: 'Nous réalisons des études techniques destinées à garantir la faisabilité, la stabilité, la fonctionnalité et la durabilité des ouvrages de génie civil.',
    cta: 'Demander une étude',
    image: img('photo-1503387762-592deb58ef4e'),
    groups: [
      {
        title: 'Conception',
        items: [
          'Études de faisabilité technique et financière',
          'Études architecturales et conception des bâtiments',
          'Élaboration des plans architecturaux et techniques',
          'Assistance à la constitution des dossiers de permis de construire',
        ],
      },
      {
        title: 'Structures et calculs',
        items: [
          'Études de structures en béton armé et structures métalliques',
          'Calcul et dimensionnement des ouvrages',
          'Modélisation et analyse des structures',
          'Études géotechniques et exploitation des données géotechniques',
        ],
      },
      {
        title: 'Dossier d’exécution et économie',
        items: [
          'Élaboration des plans d’exécution',
          'Métrés, quantitatifs et estimatifs des travaux',
          'Élaboration des devis descriptifs et quantitatifs',
          'Assistance technique aux maîtres d’ouvrage',
        ],
      },
    ],
    means: ['AutoCAD', 'Revit', 'Archicad', 'Civil 3D', 'Robot Structural Analysis'],
    deliverables: ['Rapport de faisabilité', 'Notes de calcul', 'Plans architecturaux et d’exécution', 'Devis descriptif, quantitatif et estimatif'],
    audience: 'Particuliers, promoteurs immobiliers, entreprises et institutions qui préparent un projet de construction ou de réhabilitation.',
  },
  {
    id: 'pole-02',
    slug: 'controle-supervision-assistance-technique',
    code: '02',
    verb: 'Contrôler · Superviser',
    title: 'Contrôle, supervision et assistance technique',
    short: 'Contrôle & supervision',
    service: 'Contrôle et supervision des travaux',
    teaser: 'Conformité des travaux, suivi de chantier, coordination, réception des ouvrages.',
    desc: 'ARDI accompagne les maîtres d’ouvrage dans le contrôle technique et le suivi de leurs projets, afin de s’assurer de la conformité des travaux aux plans, prescriptions techniques et exigences contractuelles.',
    cta: 'Demander une mission de contrôle',
    image: img('photo-1541888946425-d0fbb1861564'),
    groups: [
      {
        title: 'Contrôle de conformité',
        items: [
          'Contrôle de conformité des travaux',
          'Vérification des plans et documents d’exécution',
          'Contrôle de la qualité des matériaux et ouvrages',
          'Vérification des dimensions et implantations',
          'Contrôle des travaux de gros œuvre et de second œuvre',
          'Identification et signalement des malfaçons',
        ],
      },
      {
        title: 'Suivi et assistance',
        items: [
          'Suivi technique périodique des chantiers',
          'Suivi de l’avancement physique des travaux',
          'Coordination technique des différents intervenants',
          'Assistance à la maîtrise d’ouvrage',
          'Élaboration des rapports de visite et comptes rendus',
          'Assistance aux opérations de réception des ouvrages',
        ],
      },
    ],
    means: ['Instruments de mesure et de relevé sur site', 'Scléromètre', 'Pachomètre / profoscope'],
    deliverables: ['Rapports de visite', 'Comptes rendus de chantier', 'Fiches de non-conformité', 'Procès-verbaux de réception'],
    audience: 'Maîtres d’ouvrage privés et publics qui confient l’exécution à une entreprise et souhaitent un regard technique indépendant.',
  },
  {
    id: 'pole-03',
    slug: 'expertise-diagnostic-investigations',
    code: '03',
    verb: 'Diagnostiquer · Mesurer',
    title: 'Expertise, diagnostic, investigations et essais techniques',
    short: 'Expertise & diagnostic',
    service: 'Expertise et diagnostic des bâtiments',
    teaser: 'Inspection, diagnostic structurel, pathologies, essais non destructifs, géoradar.',
    desc: 'ARDI réalise des missions d’inspection, d’expertise et de diagnostic technique destinées à identifier les désordres, évaluer l’état des ouvrages et proposer des solutions correctives adaptées. Nous mobilisons pour cela des équipements et méthodes d’investigation qui contribuent à l’évaluation de l’état des matériaux, des structures et des ouvrages existants.',
    cta: 'Demander une expertise',
    image: img('photo-1581092160607-ee22621dd758'),
    groups: [
      {
        title: 'Expertise et diagnostic',
        items: [
          'Inspection technique des bâtiments',
          'Diagnostic structurel des ouvrages',
          'Expertise des bâtiments fissurés ou présentant des déformations',
          'Diagnostic des infiltrations et problèmes d’humidité',
          'Inspection des toitures, façades et revêtements',
          'Diagnostic des pathologies du béton',
          'Évaluation de la corrosion des armatures',
          'Contrôle de l’état des éléments en béton armé',
          'Inspection des ouvrages de génie civil',
          'Diagnostic avant réhabilitation ou rénovation',
          'Évaluation de l’état de conservation des bâtiments',
          'Rapports d’expertise et de diagnostic',
          'Préconisations techniques pour les travaux de réparation et de réhabilitation',
        ],
      },
      {
        title: 'Investigations et essais techniques',
        items: [
          'Essais non destructifs sur les ouvrages en béton',
          'Auscultation par ultrasons',
          'Essais au scléromètre',
          'Détection et localisation des armatures',
          'Mesure de l’enrobage des armatures',
          'Investigations au géoradar',
          'Détection des réseaux enterrés',
          'Recherche d’anomalies dans les structures',
          'Investigations relatives à la corrosion des armatures',
          'Mesures et contrôles complémentaires selon la nature de la mission',
        ],
      },
    ],
    means: ['Géoradar', 'Appareil à ultrasons', 'Scléromètre', 'Pachomètre / profoscope', 'Équipements de contrôle de la corrosion et de la carbonatation'],
    deliverables: ['Rapport d’inspection', 'Rapport de diagnostic ou d’expertise', 'Rapport d’essais', 'Préconisations de réparation'],
    audience: 'Banques, institutions, gestionnaires immobiliers et propriétaires qui doivent connaître l’état réel d’un ouvrage avant d’agir.',
  },
];

/* ------------------------------------------------------------------ */
/* Indicateurs (§2.3) — valeurs ajoutées seulement après validation    */
/* ------------------------------------------------------------------ */
export const INDICATORS: { label: string; value?: string; unit?: string }[] = [
  { label: 'Études techniques et conceptions réalisées' },
  { label: 'Missions d’expertise et de diagnostic' },
  { label: 'Missions de contrôle et de supervision' },
  { label: 'Bâtiments et ouvrages inspectés' },
];

/* ------------------------------------------------------------------ */
/* Engagements (§2.4)                                                  */
/* ------------------------------------------------------------------ */
export const ENGAGEMENTS = [
  { title: 'Rigueur technique', text: 'Des études et investigations conduites selon les règles de l’art et les référentiels techniques applicables.' },
  { title: 'Expertise spécialisée', text: 'Des compétences en conception, diagnostic, inspection et évaluation de l’état des ouvrages.' },
  { title: 'Accompagnement personnalisé', text: 'Un interlocuteur technique pour comprendre vos besoins et vous orienter vers les solutions adaptées.' },
  { title: 'Fiabilité et transparence', text: 'Des constats, analyses, rapports et recommandations techniques clairement documentés.' },
];

/* ------------------------------------------------------------------ */
/* Valeurs de l'agence (§7)                                            */
/* ------------------------------------------------------------------ */
export const VALUES = [
  { title: 'La précision', text: 'Des analyses et études techniques rigoureuses.' },
  { title: 'La rigueur', text: 'Des interventions méthodiques et documentées.' },
  { title: 'L’expertise', text: 'Des solutions adaptées aux réalités techniques et économiques de chaque projet.' },
];

/* ------------------------------------------------------------------ */
/* Moyens techniques (§4)                                              */
/* ------------------------------------------------------------------ */
export const EQUIPMENT = [
  { name: 'Géoradar', use: 'Détection des réseaux et investigations dans les ouvrages.' },
  { name: 'Appareil à ultrasons', use: 'Auscultation du béton.' },
  { name: 'Scléromètre', use: 'Évaluation de la dureté superficielle du béton.' },
  { name: 'Pachomètre / profoscope', use: 'Localisation des armatures et mesure de leur enrobage.' },
  { name: 'Contrôle de la corrosion et de la carbonatation', use: 'Évaluation de l’état des armatures et du béton d’enrobage.' },
  { name: 'Instruments de mesure et de relevé', use: 'Relevés dimensionnels et constats sur site.' },
  { name: 'Drones et prises de vues techniques', use: 'Inspection des toitures, façades et zones difficiles d’accès, selon disponibilité.' },
];

export const SOFTWARE = ['AutoCAD', 'Revit', 'Civil 3D', 'Robot Structural Analysis', 'Archicad', 'Logiciels de modélisation et de calcul adaptés aux missions'];

/** Méthode d'intervention (§4 — 5.3) */
export const METHOD = [
  { title: 'Analyse du besoin', text: 'Définition des objectifs de la mission avec le maître d’ouvrage.' },
  { title: 'Visite et inspection', text: 'Observation de l’ouvrage et de son environnement sur site.' },
  { title: 'Relevés et investigations', text: 'Mesures, essais et relevés techniques adaptés à la mission.' },
  { title: 'Analyse des résultats', text: 'Interprétation des constats et des mesures.' },
  { title: 'Rapport technique', text: 'Un document clair, illustré et argumenté.' },
  { title: 'Recommandations', text: 'Préconisations et solutions adaptées au projet.' },
];

/* ------------------------------------------------------------------ */
/* Organigramme (§6)                                                   */
/* ------------------------------------------------------------------ */
export const DEPARTMENTS = [
  {
    code: '01',
    kind: 'etudes' as const,
    title: 'Département Études techniques et conception',
    tasks: ['Études architecturales', 'Études de structures', 'Calcul et dimensionnement', 'Plans techniques et d’exécution', 'Métrés et estimations'],
  },
  {
    code: '02',
    kind: 'controle' as const,
    title: 'Département Contrôle et supervision',
    tasks: ['Contrôle technique des travaux', 'Suivi et supervision des chantiers', 'Coordination technique', 'Rapports et comptes rendus'],
  },
  {
    code: '03',
    kind: 'diagnostic' as const,
    title: 'Département Expertise et diagnostic',
    tasks: ['Inspection des bâtiments', 'Diagnostic structurel', 'Diagnostic des pathologies', 'Investigations et essais techniques', 'Rapports d’expertise'],
  },
];

/* ------------------------------------------------------------------ */
/* Formulaire de contact (§8)                                          */
/* ------------------------------------------------------------------ */
export const SERVICE_OPTIONS = [
  { value: 'Études techniques et conception', label: 'Études & conception' },
  { value: 'Études de structures et dimensionnement', label: 'Structures & dimensionnement' },
  { value: 'Contrôle et supervision des travaux', label: 'Contrôle & supervision' },
  { value: 'Expertise et diagnostic des bâtiments', label: 'Expertise & diagnostic' },
  { value: 'Investigations et essais techniques', label: 'Investigations & essais' },
  { value: 'Autres demandes', label: 'Autre demande' },
];

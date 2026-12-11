/**
 * Contenu du site ARDI du Patrimoine.
 * Source unique pour le site statique ; sera remplacé par Supabase.
 *
 * Références : missions réelles transmises par ARDI (décembre 2026).
 * Conformément au cahier des charges (§5), un client n'est cité qu'avec son autorisation
 * et seules des photographies autorisées sont publiées.
 */

export type ProjectStatus = 'Réalisé' | "En cours d'exécution" | 'En étude' | 'À venir';

/** Types d'intervention (classement des références, cahier des charges §5). */
export const INTERVENTION_TYPES = [
  'Études techniques et conception',
  'Contrôle et supervision des travaux',
  'Expertise et diagnostic',
  'Investigations et essais techniques',
] as const;
export type InterventionType = (typeof INTERVENTION_TYPES)[number];

export interface GalleryItem { url: string; caption?: string }

export interface Project {
  id: string;
  /** Intitulé du projet */
  title: string;
  type: InterventionType;
  status: ProjectStatus;
  location?: string;
  /** Client ou maître d'ouvrage : uniquement avec son autorisation */
  client?: string;
  /** Nature de l'ouvrage */
  nature?: string;
  /** Année d'intervention : uniquement si elle est vérifiée */
  year?: string;
  coverImage?: string;
  shortDesc?: string;
  /** Mission confiée à ARDI */
  mission: string;
  /** Prestations effectivement réalisées */
  services: string[];
  /** Moyens techniques mobilisés */
  means?: string[];
  /** Résultats ou livrables de la mission */
  deliverables?: string;
  /** Photographies autorisées */
  gallery?: GalleryItem[];
}

export interface NewsItem {
  id: string;
  title: string;
  category?: string;
  date?: string;
  readTime?: string;
  image?: string;
  summary?: string;
  content?: string;
}

export interface Company {
  name: string;
  signature: string;
  baseline: string;
  phones: string[];
  whatsapp: string;
  email: string;
  address: string;
  hours: { week: string; saturday: string };
}

export interface SiteData {
  company: Company;
  projects: Project[];
  news: NewsItem[];
}

const img = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const DATA: SiteData = {
  company: {
    name: 'ARDI du Patrimoine',
    signature: "La précision technique, la rigueur et l'expertise au service de la durabilité des ouvrages.",
    baseline: "Bureau d'études, d'ingénierie et d'expertise du bâtiment et des ouvrages de génie civil",
    phones: ['+229 96 43 68 50', '+229 69 05 38 64'],
    whatsapp: '+22996436850',
    email: 'ardidupatrimoine@gmail.com',
    address: 'Sékandji Maison / EHOUMI C/449, République du Bénin',
    hours: { week: '08h00 – 18h30', saturday: '09h00 – 14h00' },
  },

  projects: [
    {
      id: 'proj-1',
      title: 'Résidence R+2 — études de structure et plans d’exécution',
      type: 'Études techniques et conception',
      status: 'Réalisé',
      location: 'Lomé (Togo)',
      nature: 'Résidence R+2 de six logements',
      coverImage: '/images/projets/residence-r2-lome.jpg',
      shortDesc: 'Conception de la structure en béton armé et production des plans d’exécution d’une résidence de six logements.',
      mission: 'Études techniques de structure et production du dossier d’exécution pour le compte du maître d’ouvrage.',
      services: [
        'Conception de la structure en béton armé',
        'Production des plans d’exécution',
      ],
      means: ['Robot Structural Analysis', 'AutoCAD', 'Revit'],
      deliverables: 'Notes de calcul et plans d’exécution de la structure en béton armé.',
      gallery: [{ url: '/images/projets/residence-r2-lome.jpg', caption: 'Perspective du projet — résidence R+2, Lomé' }],
    },
    {
      id: 'proj-2',
      title: 'Résidence R+1 — contrôle et supervision des travaux',
      type: 'Contrôle et supervision des travaux',
      status: "En cours d'exécution",
      location: 'Djeffa (Bénin)',
      nature: 'Résidence R+1',
      coverImage: '/images/projets/controle-residence-r1-djeffa.jpg',
      shortDesc: 'Suivi technique d’une résidence R+1 à Djeffa : conformité des travaux exécutés aux plans et prescriptions techniques.',
      mission: 'Mission de contrôle et de supervision des travaux pour le compte du maître d’ouvrage : vérification de la conformité des travaux exécutés aux plans et aux prescriptions techniques.',
      services: [
        'Suivi technique du chantier',
        'Contrôle de la conformité des travaux aux plans',
        'Contrôle du respect des prescriptions techniques',
      ],
      deliverables: 'Rapports de visite et comptes rendus de chantier.',
      gallery: [{ url: '/images/projets/controle-residence-r1-djeffa.jpg', caption: 'Suivi des travaux de fondations et d’élévation — Djeffa' }],
    },
    {
      id: 'proj-3',
      title: 'Immeuble de bureaux R+2 — études de faisabilité et conception',
      type: 'Études techniques et conception',
      status: 'Réalisé',
      location: 'Lomé (Togo)',
      nature: 'Immeuble de bureaux R+2',
      coverImage: '/images/projets/immeuble-bureaux-lome.jpg',
      shortDesc: 'Conception architecturale, calcul structural et études financières d’un immeuble de bureaux R+2 à Lomé.',
      mission: 'Études de faisabilité et de conception pour le compte du maître d’ouvrage : conception architecturale, calcul de la structure et étude financière du projet.',
      services: [
        'Conception architecturale',
        'Calcul structural',
        'Études financières',
      ],
      means: ['Archicad', 'Revit', 'Robot Structural Analysis'],
      deliverables: 'Plans architecturaux, notes de calcul de structure et étude financière du projet.',
      gallery: [{ url: '/images/projets/immeuble-bureaux-lome.jpg', caption: 'Perspective du projet — immeuble de bureaux R+2, Lomé' }],
    },
    {
      id: 'proj-4',
      title: 'BCEAO Parakou — expertise technique et diagnostic des bâtiments',
      type: 'Expertise et diagnostic',
      status: 'Réalisé',
      location: 'Parakou (Bénin)',
      client: 'BCEAO — Agence auxiliaire de Parakou',
      nature: 'Bâtiments et infrastructures d’une agence bancaire',
      coverImage: '/images/projets/expertise-bceao-parakou.jpg',
      shortDesc: 'Inspection et diagnostic des bâtiments et infrastructures de l’Agence auxiliaire de la BCEAO à Parakou, en vue de leur réhabilitation.',
      mission: 'Assistance technique à un partenaire dans le cadre d’une mission d’expertise technique de l’Agence auxiliaire de la BCEAO à Parakou.',
      services: [
        'Inspection et diagnostic de l’état des bâtiments et infrastructures',
        'Identification des désordres affectant les ouvrages',
        'Analyse des pathologies constatées',
        'Recommandations techniques en vue de la réhabilitation et de la préservation du patrimoine bâti',
      ],
      means: [
        'Télémètre laser',
        'Niveau laser',
        'Humidimètre',
        'Scléromètre',
        'Profoscope',
        'Géoradar structure',
        'Géoradar GSSI',
        'Caméra thermique',
        'Appareil photographique',
      ],
      deliverables: 'Rapport d’expertise : constats, analyse des pathologies et recommandations de réhabilitation.',
      gallery: [{ url: '/images/projets/expertise-bceao-parakou.jpg', caption: 'Agence auxiliaire de la BCEAO — Parakou' }],
    },
    {
      id: 'proj-5',
      title: 'Stades omnisports du Bénin — expertise technique et diagnostic des infrastructures',
      type: 'Expertise et diagnostic',
      status: 'Réalisé',
      location: 'Site de Dogbo (Bénin)',
      client: 'SIRAT',
      nature: 'Complexe sportif (programme des 22 stades omnisports du Bénin)',
      coverImage: '/images/projets/expertise-stade-dogbo.jpg',
      shortDesc: 'Expertise technique d’un complexe sportif du programme des 22 stades omnisports du Bénin, site de Dogbo.',
      mission: 'Assistance technique à un partenaire dans le cadre d’une mission d’expertise technique du complexe sportif, inscrite dans le programme des 22 stades omnisports du Bénin.',
      services: [
        'Inspection des ouvrages et équipements',
        'Identification des désordres affectant les structures, les bâtiments, les installations techniques et les aménagements extérieurs',
        'Recommandations de réhabilitation',
        'Évaluation des travaux de remise en état',
      ],
      means: [
        'Télémètre laser',
        'Niveau laser',
        'Humidimètre',
        'Scléromètre',
        'Profoscope',
        'Géoradar structure',
        'Appareil photographique',
      ],
      deliverables: 'Rapport d’expertise : désordres identifiés, recommandations de réhabilitation et évaluation des travaux.',
      gallery: [{ url: '/images/projets/expertise-stade-dogbo.jpg', caption: 'Stade omnisports — site de Dogbo' }],
    },
    {
      id: 'proj-6',
      title: 'Bâtiment sinistré — expertise technique et évaluation financière',
      type: 'Expertise et diagnostic',
      status: 'Réalisé',
      location: 'Commune de Ouidah (Bénin)',
      client: 'DATO Camille',
      nature: 'Boutique sinistrée',
      coverImage: '/images/projets/expertise-batiment-sinistre-ouidah.jpg',
      shortDesc: 'Expertise technique d’une boutique sinistrée : inspection des désordres, état du bâtiment et estimation des travaux de remise en état.',
      mission: 'Assistance technique à un partenaire dans le cadre d’une mission d’expertise technique d’une boutique sinistrée.',
      services: [
        'Inspection des désordres',
        'Évaluation de l’état du bâtiment',
        'Estimation financière des travaux de remise en état',
      ],
      means: [
        'Télémètre laser',
        'Niveau laser',
        'Humidimètre',
        'Scléromètre',
        'Appareil photographique',
      ],
      deliverables: 'Rapport d’expertise et estimation financière des travaux de remise en état.',
      gallery: [{ url: '/images/projets/expertise-batiment-sinistre-ouidah.jpg', caption: 'Bâtiment sinistré — commune de Ouidah' }],
    },
    {
      id: 'proj-7',
      title: 'Villa R+1 — contrôle et supervision des travaux',
      type: 'Contrôle et supervision des travaux',
      status: "En cours d'exécution",
      location: 'Sékandji (Bénin)',
      client: 'BANKOLE Wilfried',
      nature: 'Villa R+1',
      coverImage: '/images/projets/controle-villa-r1-sekandji-1.jpg',
      shortDesc: 'Suivi technique d’une villa R+1 à Sékandji : conformité des travaux exécutés aux plans et prescriptions techniques.',
      mission: 'Mission de contrôle et de supervision des travaux pour le compte du maître d’ouvrage : vérification de la conformité des travaux exécutés aux plans et aux prescriptions techniques.',
      services: [
        'Suivi technique du chantier',
        'Contrôle de la conformité des travaux aux plans',
        'Contrôle du respect des prescriptions techniques',
      ],
      deliverables: 'Rapports de visite et comptes rendus de chantier.',
      gallery: [{ url: '/images/projets/controle-villa-r1-sekandji-1.jpg', caption: 'Visite de supervision du gros œuvre — Sékandji' }],
    },
    {
      id: 'proj-12',
      title: 'Villa R+1 — contrôle et supervision des travaux',
      type: 'Contrôle et supervision des travaux',
      status: 'Réalisé',
      location: 'Sékandji (Bénin)',
      client: 'AMIDOU Adil',
      nature: 'Villa R+1',
      coverImage: '/images/projets/controle-villa-r1-sekandji-2.jpg',
      shortDesc: 'Suivi technique d’une villa R+1 à Sékandji : conformité des travaux exécutés aux plans et prescriptions techniques.',
      mission: 'Mission de contrôle et de supervision des travaux pour le compte du maître d’ouvrage : vérification de la conformité des travaux exécutés aux plans et aux prescriptions techniques.',
      services: [
        'Suivi technique du chantier',
        'Contrôle de la conformité des travaux aux plans',
        'Contrôle du respect des prescriptions techniques',
      ],
      deliverables: 'Rapports de visite et comptes rendus de chantier.',
      gallery: [{ url: '/images/projets/controle-villa-r1-sekandji-2.jpg', caption: 'Structure en béton armé et maçonnerie — Sékandji' }],
    },
    {
      id: 'proj-8',
      title: 'Bâtiment R+1 — expertise technique et constat',
      type: 'Expertise et diagnostic',
      status: 'Réalisé',
      location: 'Vèdoko, Cotonou (Bénin)',
      client: 'DEGBE Judith',
      nature: 'Bâtiment R+1',
      coverImage: '/images/projets/expertise-batiment-r1-vedoko.jpg',
      shortDesc: 'Inspection visuelle d’un bâtiment R+1 : constat de l’état apparent des ouvrages et observations techniques.',
      mission: 'Assistance technique à un partenaire dans le cadre d’une mission d’inspection visuelle d’un bâtiment R+1.',
      services: [
        'Constat de l’état apparent des ouvrages',
        'Examen des façades et des éléments constructifs',
        'Identification des éventuels désordres',
        'Formulation d’observations techniques',
      ],
      means: [
        'Télémètre laser',
        'Niveau laser',
        'Humidimètre',
        'Scléromètre',
        'Profoscope',
        'Géoradar structure',
        'Appareil photographique',
      ],
      deliverables: 'Procès-verbal de constat et observations techniques.',
      gallery: [{ url: '/images/projets/expertise-batiment-r1-vedoko.jpg', caption: 'Bâtiment R+1 — Vèdoko' }],
    },
    {
      id: 'proj-13',
      title: 'Rénovation de bâtiment — expertise technique, constat et évaluation des travaux',
      type: 'Expertise et diagnostic',
      status: 'Réalisé',
      location: 'Le Bélier, Cotonou (Bénin)',
      client: 'M. AKPITI',
      nature: 'Propriété immobilière',
      coverImage: '/images/projets/expertise-renovation-le-belier.jpg',
      shortDesc: 'Inspection technique d’une propriété immobilière : diagnostic, recommandations de rénovation et évaluation des travaux.',
      mission: 'Inspection technique d’une propriété immobilière en vue de sa rénovation.',
      services: [
        'Diagnostic de l’état des ouvrages',
        'Identification des dégradations',
        'Recommandations de rénovation',
        'Évaluation quantitative des travaux de réhabilitation et d’aménagement',
      ],
      means: [
        'Télémètre laser',
        'Niveau laser',
        'Humidimètre',
        'Scléromètre',
        'Profoscope',
        'Géoradar structure',
        'Appareil photographique',
      ],
      deliverables: 'Rapport d’expertise, recommandations de rénovation et évaluation quantitative des travaux.',
      gallery: [{ url: '/images/projets/expertise-renovation-le-belier.jpg', caption: 'Toitures et ouvrages inspectés — Le Bélier' }],
    },
    {
      id: 'proj-9',
      title: 'Villa R+1 — conception et études',
      type: 'Études techniques et conception',
      status: 'Réalisé',
      location: 'Sékandji (Bénin)',
      nature: 'Villa R+1',
      coverImage: '/images/projets/villa-r1-sekandji.jpg',
      shortDesc: 'Conception architecturale, calcul structural et études financières d’une villa R+1 à Sékandji.',
      mission: 'Conception et études techniques de la villa pour le compte du maître d’ouvrage : architecture, structure et étude financière du projet.',
      services: [
        'Conception architecturale',
        'Calcul structural',
        'Études financières',
      ],
      means: ['Archicad', 'Revit', 'Robot Structural Analysis'],
      deliverables: 'Plans architecturaux, notes de calcul de structure et étude financière du projet.',
      gallery: [{ url: '/images/projets/villa-r1-sekandji.jpg', caption: 'Perspective du projet — villa R+1, Sékandji' }],
    },
    {
      id: 'proj-10',
      title: 'Bureau administratif R+2 — études de structure et plans d’exécution',
      type: 'Études techniques et conception',
      status: 'Réalisé',
      location: 'Ouidah (Bénin)',
      client: 'Mairie de Ouidah',
      nature: 'Bâtiment administratif R+2',
      coverImage: '/images/projets/bureau-administratif-ouidah.jpg',
      shortDesc: 'Conception de la structure en béton armé et production des plans d’exécution du bureau administratif de la Mairie de Ouidah.',
      mission: 'Études techniques de structure et production du dossier d’exécution du bureau administratif pour le compte de la Mairie de Ouidah.',
      services: [
        'Conception de la structure en béton armé',
        'Production des plans d’exécution',
      ],
      means: ['Robot Structural Analysis', 'AutoCAD', 'Revit'],
      deliverables: 'Notes de calcul et plans d’exécution de la structure en béton armé.',
      gallery: [{ url: '/images/projets/bureau-administratif-ouidah.jpg', caption: 'Perspective du projet — bureau administratif R+2, Ouidah' }],
    },
    {
      id: 'proj-11',
      title: 'Immeuble de bureaux R+1 — études de faisabilité et conception',
      type: 'Études techniques et conception',
      status: 'Réalisé',
      location: 'Djeffa (Bénin)',
      nature: 'Immeuble de bureaux R+1',
      coverImage: '/images/projets/immeuble-r1-djeffa.jpg',
      shortDesc: 'Conception architecturale, calcul structural et études financières d’un immeuble de bureaux R+1 à Djeffa.',
      mission: 'Études de faisabilité et de conception pour le compte du maître d’ouvrage : conception architecturale, calcul de la structure et étude financière du projet.',
      services: [
        'Conception architecturale',
        'Calcul structural',
        'Études financières',
      ],
      means: ['Archicad', 'Revit', 'Robot Structural Analysis'],
      deliverables: 'Plans architecturaux, notes de calcul de structure et étude financière du projet.',
      gallery: [{ url: '/images/projets/immeuble-r1-djeffa.jpg', caption: 'Perspective du projet — immeuble de bureaux R+1, Djeffa' }],
    },
    {
      id: 'proj-14',
      title: 'Extension du laboratoire de biochimie de la SOBEBRA — assistance technique',
      type: 'Études techniques et conception',
      status: 'À venir',
      location: 'Cotonou (Bénin)',
      client: 'AFRI TP (entreprise exécutante)',
      nature: 'Extension d’un laboratoire de biochimie',
      coverImage: '/images/projets/extension-laboratoire-sobebra.jpg',
      shortDesc: 'Assistance technique à l’entreprise exécutante pour l’étude des plans d’exécution de l’extension du laboratoire de biochimie de la SOBEBRA à Cotonou.',
      mission: 'Assistance technique à l’entreprise exécutante, AFRI TP, pour l’étude des plans d’exécution de l’extension du laboratoire de biochimie de la SOBEBRA à Cotonou.',
      services: [
        'Étude des plans d’exécution',
        'Assistance technique à l’entreprise exécutante',
      ],
      gallery: [{ url: '/images/projets/extension-laboratoire-sobebra.jpg', caption: 'Perspective du projet — extension du laboratoire de biochimie, SOBEBRA Cotonou' }],
    },
  ],

  news: [
    {
      id: 'news-1',
      title: 'Comment prévenir et traiter les infiltrations d’eau en zone côtière au Bénin ?',
      category: 'Conseils techniques',
      date: '14 novembre 2026',
      readTime: '4 min',
      image: '/images/journal/infiltrations-cotieres.jpg',
      summary: 'L’humidité ascensionnelle et les embruns salins sont deux menaces majeures pour les bâtiments du littoral. Ce que recommandent nos ingénieurs.',
      content: `La proximité de l’océan et le niveau élevé de la nappe phréatique sur le cordon littoral béninois imposent des mesures rigoureuses dès la conception des fondations.

Les désordres fréquemment rencontrés :
1. Les remontées capillaires dans les soubassements, en l’absence de coupure de capillarité conforme.
2. L’oxydation prématurée des armatures par pénétration des chlorures, qui provoque l’éclatement du béton d’enrobage.
3. Les infiltrations sur les toitures-terrasses mal drainées.

Nos recommandations :
- Prévoir un enrobage suffisant des armatures pour les bétons exposés aux embruns.
- Recourir à des adjuvants hydrofuges et à des ciments adaptés aux environnements marins.
- Faire réaliser un diagnostic périodique pour traiter les désordres avant qu’ils n’affaiblissent la structure.`,
    },
    {
      id: 'news-2',
      title: 'Contrôle des travaux : à quoi sert une visite de supervision ?',
      category: 'Contrôle et supervision',
      date: '02 novembre 2026',
      readTime: '3 min',
      image: '/images/journal/visite-supervision.jpg',
      summary: 'Vérifier la conformité des travaux aux plans et aux prescriptions avant qu’il ne soit trop tard pour corriger.',
      content: `La supervision des travaux n’est pas l’exécution : l’entreprise construit, le contrôleur vérifie pour le compte du maître d’ouvrage.

Lors d’une visite, nos ingénieurs vérifient notamment :
- la conformité des ouvrages aux plans d’exécution ;
- les dimensions, implantations et enrobages ;
- la qualité apparente des matériaux mis en œuvre ;
- l’avancement réel par rapport au planning.

Chaque visite donne lieu à un compte rendu écrit : les écarts sont signalés, documentés et suivis jusqu’à leur levée.`,
    },
    {
      id: 'news-3',
      title: 'Le carnet de santé du bâtiment : un outil pour préserver la valeur de votre patrimoine',
      category: 'Patrimoine bâti',
      date: '20 octobre 2026',
      readTime: '5 min',
      image: img('photo-1460317442991-0ec209397118', 800),
      summary: 'Garder la trace des inspections, diagnostics et réparations permet d’anticiper les travaux et de défendre la valeur d’un bien.',
      content: `Comme un dossier médical, le carnet de santé d’un bâtiment rassemble son historique technique : plans de récolement, rapports d’inspection, diagnostics, dates des réfections d’étanchéité, contrôles de fissuration.

Ce qu’il apporte au propriétaire :
- Anticiper les gros travaux et étaler les dépenses dans le temps.
- Disposer d’éléments documentés lors d’une vente ou d’une demande de financement.
- Suivre l’évolution des désordres d’une inspection à l’autre.`,
    },
  ],
};

/**
 * Contenu du site ARDI du Patrimoine.
 * Source unique pour le site statique ; sera remplacé par Supabase.
 *
 * ⚠ Références : les fiches ci-dessous sont des EXEMPLES de mise en forme.
 * Conformément au cahier des charges (§5), chaque référence doit être vérifiée
 * (mission réelle, autorisation du client, photographies autorisées) avant publication définitive.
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
      title: 'Résidence R+3 — études de structure et plans d’exécution',
      type: 'Études techniques et conception',
      status: 'Réalisé',
      location: 'Cotonou - Haie Vive',
      nature: 'Bâtiment résidentiel R+3 (6 logements)',
      coverImage: img('photo-1600585154340-be6161a56a0c'),
      shortDesc: 'Conception de la structure en béton armé et production des plans d’exécution d’une résidence de six logements.',
      mission: 'Études techniques de structure et production du dossier d’exécution pour le compte du maître d’ouvrage. Les travaux ont été exécutés par une entreprise de construction distincte.',
      services: [
        'Descente de charges et dimensionnement des éléments en béton armé',
        'Modélisation et analyse de la structure',
        'Plans de coffrage et de ferraillage',
        'Métrés, quantitatifs et estimatifs',
      ],
      means: ['Robot Structural Analysis', 'AutoCAD', 'Revit'],
      deliverables: 'Note de calcul, plans d’exécution béton armé, devis quantitatif et estimatif.',
      gallery: [
        { url: img('photo-1600585154340-be6161a56a0c'), caption: 'Ouvrage achevé (travaux réalisés par l’entreprise titulaire)' },
        { url: img('photo-1503387762-592deb58ef4e'), caption: 'Phase d’études : plans et vérifications' },
      ],
    },
    {
      id: 'proj-2',
      title: 'Plateforme logistique — contrôle et supervision des travaux',
      type: 'Contrôle et supervision des travaux',
      status: "En cours d'exécution",
      location: 'Sèmè-Podji (zone industrielle)',
      nature: 'Entrepôt à charpente métallique et dallage industriel',
      coverImage: img('photo-1586528116311-ad8dd3c8310d'),
      shortDesc: 'Suivi technique d’un pôle d’entreposage : conformité des travaux exécutés aux plans et prescriptions techniques.',
      mission: 'Mission de contrôle et de supervision des travaux pour le compte du maître d’ouvrage. L’exécution est assurée par l’entreprise titulaire du marché.',
      services: [
        'Vérification des plans et documents d’exécution',
        'Suivi technique périodique du chantier',
        'Contrôle des dimensions, implantations et ouvrages de gros œuvre',
        'Identification et signalement des malfaçons',
        'Rapports de visite et comptes rendus',
      ],
      means: ['Instruments de mesure et de relevé sur site', 'Scléromètre'],
      deliverables: 'Rapports de visite périodiques, fiches de non-conformité, suivi de l’avancement physique.',
      gallery: [
        { url: img('photo-1586528116311-ad8dd3c8310d'), caption: 'Visite de contrôle de la structure' },
        { url: img('photo-1504307651254-35680f356dfd'), caption: 'Suivi des travaux de terrassement' },
      ],
    },
    {
      id: 'proj-3',
      title: 'Immeuble de bureaux R+7 — études de faisabilité et conception',
      type: 'Études techniques et conception',
      status: 'En étude',
      location: 'Cotonou - Cadjehoun',
      nature: 'Immeuble de bureaux R+7',
      coverImage: img('photo-1486406146926-c627a92ad1ab'),
      shortDesc: 'Études de faisabilité technique et financière, conception architecturale et pré-dimensionnement de la structure.',
      mission: 'Études de faisabilité et de conception pour le compte du maître d’ouvrage, en amont de la consultation des entreprises.',
      services: [
        'Étude de faisabilité technique et financière',
        'Conception architecturale',
        'Exploitation des données géotechniques',
        'Pré-dimensionnement de la structure',
        'Assistance à la constitution du dossier de permis de construire',
      ],
      means: ['Archicad', 'Revit', 'Robot Structural Analysis'],
      deliverables: 'Rapport de faisabilité, esquisse et avant-projet, estimation prévisionnelle.',
      gallery: [{ url: img('photo-1486406146926-c627a92ad1ab'), caption: 'Contexte urbain du projet' }],
    },
    {
      id: 'proj-4',
      title: 'Hôtel en front de mer — diagnostic pathologique avant réhabilitation',
      type: 'Expertise et diagnostic',
      status: 'Réalisé',
      location: 'Grand-Popo (front de mer)',
      nature: 'Bâtiment hôtelier en béton armé exposé aux embruns',
      coverImage: img('photo-1571896349842-33c89424de2d'),
      shortDesc: 'Diagnostic des pathologies du béton et de la corrosion des armatures sur un bâtiment exposé à l’air salin.',
      mission: 'Expertise et diagnostic de l’état de la structure avant les travaux de réhabilitation, avec préconisations techniques.',
      services: [
        'Inspection technique du bâtiment',
        'Diagnostic des pathologies du béton',
        'Évaluation de la corrosion des armatures',
        'Préconisations techniques pour la réparation',
      ],
      means: ['Pachomètre / profoscope', 'Scléromètre', 'Équipements de contrôle de la corrosion et de la carbonatation'],
      deliverables: 'Rapport de diagnostic avec cartographie des désordres et préconisations de réparation.',
      gallery: [{ url: img('photo-1571896349842-33c89424de2d'), caption: 'Vue d’ensemble de l’ouvrage diagnostiqué' }],
    },
    {
      id: 'proj-5',
      title: 'Ensemble de 24 villas — inspection et évaluation de l’état de conservation',
      type: 'Expertise et diagnostic',
      status: "En cours d'exécution",
      location: 'Abomey-Calavi (Arconville)',
      nature: 'Ensemble résidentiel de 24 villas',
      coverImage: img('photo-1512917774080-9991f1c4c750'),
      shortDesc: 'Inspection technique périodique et évaluation de l’état de conservation d’un ensemble résidentiel.',
      mission: 'Inspection des bâtiments et évaluation de leur état de conservation pour orienter le programme d’entretien du gestionnaire.',
      services: [
        'Inspection des toitures, façades et revêtements',
        'Diagnostic des infiltrations et problèmes d’humidité',
        'Évaluation de l’état de conservation des bâtiments',
        'Hiérarchisation des interventions',
      ],
      means: ['Instruments de mesure et de relevé sur site', 'Drones et prises de vues techniques (selon disponibilité)'],
      deliverables: 'Fiches d’inspection par villa et rapport de synthèse avec priorités d’intervention.',
      gallery: [{ url: img('photo-1512917774080-9991f1c4c750'), caption: 'Villa inspectée' }],
    },
    {
      id: 'proj-6',
      title: 'Immeuble R+4 — essais non destructifs sur éléments en béton armé',
      type: 'Investigations et essais techniques',
      status: 'Réalisé',
      location: 'Porto-Novo',
      nature: 'Immeuble de rapport R+4',
      coverImage: img('photo-1582268611958-ebfd161ef9cf'),
      shortDesc: 'Campagne d’essais non destructifs pour évaluer la qualité du béton et localiser les armatures.',
      mission: 'Investigations et essais techniques sur la structure existante, en appui à une expertise de solidité.',
      services: [
        'Auscultation du béton par ultrasons',
        'Essais au scléromètre',
        'Détection et localisation des armatures',
        'Mesure de l’enrobage des armatures',
      ],
      means: ['Appareil à ultrasons', 'Scléromètre', 'Pachomètre / profoscope'],
      deliverables: 'Rapport d’essais avec relevés, interprétation des résultats et recommandations.',
      gallery: [{ url: img('photo-1582268611958-ebfd161ef9cf'), caption: 'Immeuble investigué' }],
    },
    {
      id: 'proj-7',
      title: 'Centre médical — assistance technique au maître d’ouvrage',
      type: 'Contrôle et supervision des travaux',
      status: 'À venir',
      location: 'Parakou',
      nature: 'Établissement de santé',
      coverImage: img('photo-1519494026892-80bbd2d6fd0d'),
      shortDesc: 'Assistance technique au maître d’ouvrage pour le suivi des études et des travaux d’un établissement de santé.',
      mission: 'Assistance à la maîtrise d’ouvrage et supervision technique des travaux qui seront exécutés par les entreprises retenues.',
      services: [
        'Vérification des plans et documents d’exécution',
        'Coordination technique des intervenants',
        'Suivi de l’avancement physique des travaux',
        'Assistance aux opérations de réception',
      ],
      deliverables: 'Comptes rendus de coordination, rapports d’avancement, procès-verbaux de réception.',
      gallery: [{ url: img('photo-1519494026892-80bbd2d6fd0d'), caption: 'Projet en préparation' }],
    },
    {
      id: 'proj-8',
      title: 'Ouvrage de drainage — détection des réseaux enterrés au géoradar',
      type: 'Investigations et essais techniques',
      status: 'Réalisé',
      location: 'Sékandji / Sèmè-Podji',
      nature: 'Caniveau en béton armé et voirie',
      coverImage: img('photo-1621905251189-08b45d6a269e'),
      shortDesc: 'Investigations au géoradar avant travaux pour localiser les réseaux enterrés et sécuriser l’implantation.',
      mission: 'Investigations techniques préalables à la conception et à l’exécution d’un ouvrage de drainage.',
      services: [
        'Investigations au géoradar',
        'Détection et repérage des réseaux enterrés',
        'Recherche d’anomalies dans le sous-sol',
      ],
      means: ['Géoradar', 'Instruments de mesure et de relevé sur site'],
      deliverables: 'Plan de repérage des réseaux et rapport d’investigation.',
      gallery: [{ url: img('photo-1621905251189-08b45d6a269e'), caption: 'Zone d’investigation' }],
    },
  ],

  news: [
    {
      id: 'news-1',
      title: 'Comment prévenir et traiter les infiltrations d’eau en zone côtière au Bénin ?',
      category: 'Conseils techniques',
      date: '14 novembre 2026',
      readTime: '4 min',
      image: img('photo-1581092160607-ee22621dd758', 800),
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
      image: img('photo-1586528116311-ad8dd3c8310d', 800),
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
      image: img('photo-1486406146926-c627a92ad1ab', 800),
      summary: 'Garder la trace des inspections, diagnostics et réparations permet d’anticiper les travaux et de défendre la valeur d’un bien.',
      content: `Comme un dossier médical, le carnet de santé d’un bâtiment rassemble son historique technique : plans de récolement, rapports d’inspection, diagnostics, dates des réfections d’étanchéité, contrôles de fissuration.

Ce qu’il apporte au propriétaire :
- Anticiper les gros travaux et étaler les dépenses dans le temps.
- Disposer d’éléments documentés lors d’une vente ou d’une demande de financement.
- Suivre l’évolution des désordres d’une inspection à l’autre.`,
    },
  ],
};

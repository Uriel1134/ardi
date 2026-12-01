/**
 * Contenu du site ARDI du Patrimoine.
 * Source unique pour le premier déploiement ; sera remplacé par Supabase.
 */

export type ProjectStatus = 'Réalisé' | "En cours d'exécution" | 'En étude' | 'À venir';

export interface Spec { label: string; value: string }
export interface GalleryItem { url: string; caption?: string }

export interface Project {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  location?: string;
  client?: string;
  coverImage?: string;
  shortDesc?: string;
  fullDesc?: string;
  specs?: Spec[];
  gallery?: GalleryItem[];
  results?: string;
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

export interface Service {
  id: string;
  code: string;
  title: string;
  shortDesc: string;
  image: string;
  features: string[];
}

export interface TeamMember { name: string; role: string; specialty: string; image: string; bio: string }

export interface Company {
  name: string;
  slogan: string;
  secondarySlogan: string;
  baseline: string;
  description: string;
  phones: string[];
  whatsapp: string;
  email: string;
  address: string;
  workingHours: string;
  socials: Record<string, string>;
  stats: { label: string; value: string; icon: string }[];
  commitments: { title: string; description: string; icon: string }[];
}

export interface SiteData {
  company: Company;
  services: Service[];
  projects: Project[];
  team: TeamMember[];
  news: NewsItem[];
}

export const DATA: SiteData = {
  company: {
    name: "ARDI DU PATRIMOINE",
    slogan: "Nous concevons aujourd'hui ce qui vous inspire demain.",
    secondarySlogan: "Ensemble, construisons votre patrimoine !",
    baseline: "ARDI DU PATRIMOINE • CONCEVOIR • ÉTUDIER • RÉALISER",
    description: "Entreprise spécialisée dans les études techniques et ingénierie, la construction et rénovation de bâtiments, l'expertise et diagnostic immobilier, ainsi que la gestion et valorisation durable du patrimoine.",
    phones: ["+229 96 43 68 50", "+229 69 05 38 64"],
    whatsapp: "+22996436850",
    email: "ardidupatrimoine@gmail.com",
    address: "Sékandji Maison / EHOUMI C/449, République du Bénin",
    workingHours: "Lundi - Vendredi : 08h00 - 18h30 | Samedi : 09h00 - 14h00",
    socials: {
      linkedin: "https://linkedin.com",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com"
    },
    stats: [
      { label: "Projets Réalisés & En Cours", value: "45+", icon: "building" },
      { label: "Années d'Expertise Métier", value: "10+", icon: "award" },
      { label: "Taux de Satisfaction Clients", value: "98%", icon: "smile" },
      { label: "Surfaces Auditées & Bâties", value: "125k m²", icon: "maximize" }
    ],
    commitments: [
      {
        title: "QUALITÉ durable",
        description: "Sélection rigoureuse des matériaux, respect scrupuleux des normes constructives et garantie de pérennité de vos ouvrages.",
        icon: "shield-check"
      },
      {
        title: "ACCOMPAGNEMENT personnalisé",
        description: "Un interlocuteur technique dédié qui comprend vos exigences, vous conseille à chaque étape et défend vos intérêts.",
        icon: "users"
      },
      {
        title: "RESPECT des délais",
        description: "Planification rigoureuse, ordonnancement méthodique et tenue stricte des plannings de livraison convenus.",
        icon: "clock"
      },
      {
        title: "SÉCURITÉ et fiabilité",
        description: "Contrôles techniques permanents, sécurité des ouvriers sur chantiers et conformité réglementaire totale.",
        icon: "check-circle"
      }
    ]
  },

  services: [
    {
      id: "etudes-ingenierie",
      code: "A",
      title: "Études Techniques & Ingénierie",
      shortDesc: "Conception architecturale de pointe, études de structures en béton armé ou métal, dimensionnement et modélisations techniques.",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
      features: [
        "Études architecturales complètes et plans 2D / 3D photoréalistes",
        "Études de structures, descente de charges et dimensionnement BA",
        "Études de faisabilité technique, financière et environnementale",
        "Élaboration des dossiers de permis de construire et pièces techniques (CCTP)",
        "Assistance technique à maîtrise d'ouvrage (ATMO) et conseil en ingénierie"
      ]
    },
    {
      id: "construction-travaux",
      code: "B",
      title: "Construction & Travaux",
      shortDesc: "Réalisation d'édifices neufs, travaux de gros œuvre, second œuvre et réhabilitations lourdes avec garantie de finition irréprochable.",
      image: "https://images.unsplash.com/photo-1541888946425-d0fbb1861564?auto=format&fit=crop&w=800&q=80",
      features: [
        "Construction intégrale de bâtiments résidentiels, tertiaires et commerciaux",
        "Travaux de gros œuvre (fondations, élévation, dalles, étanchéité)",
        "Second œuvre et finitions d'excellence (plomberie, électricité, carrelage, menuiserie)",
        "Réhabilitation, restructuration et rénovation thermique et esthétique",
        "Suivi, ordonnancement, pilotage et coordination générale de chantiers (OPC)"
      ]
    },
    {
      id: "expertise-diagnostic",
      code: "C",
      title: "Expertise & Diagnostic Immobilier",
      shortDesc: "Audits de sécurité, identification des pathologies du bâti, détection des infiltrations et préconisations de reprise technique.",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      features: [
        "Expertise technique approfondie des bâtiments fissurés ou affaissés",
        "Diagnostic précis des pathologies et désordres constructifs (béton, armatures)",
        "Recherche scientifique des causes d'infiltration, d'humidité et de salinité",
        "Évaluation globale de l'état de solidité et de vétusté des constructions",
        "Rapports d'expertise certifiés avec solutions réparatrices chiffrées"
      ]
    },
    {
      id: "gestion-patrimoine",
      code: "D",
      title: "Gestion & Valorisation du Patrimoine",
      shortDesc: "Maintenance préventive, suivi de l'actif immobilier, conseil en investissement et valorisation à long terme pour propriétaires.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      features: [
        "Assistance technique à la gestion et exploitation des biens immobiliers",
        "Élaboration de carnets d'entretien et plans de maintenance préventive",
        "Audits techniques périodiques pour préserver la valeur marchande du patrimoine",
        "Conseil stratégique en optimisation énergétique et modernisation d'actifs",
        "Accompagnement sur-mesure des investisseurs institutionnels et particuliers"
      ]
    }
  ],

  projects: [
    {
      id: "proj-1",
      title: "Résidence Moderne Les Palmiers (R+3)",
      category: "Construction & Travaux",
      status: "Réalisé",
      location: "Cotonou - Haie Vive",
      client: "SCI Immobilière du Golfe",
      coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      shortDesc: "Construction d'une résidence de grand standing comprenant 6 appartements de luxe avec toiture-terrasse aménagée.",
      fullDesc: "Mission complète de maîtrise d'œuvre et réalisation des travaux de gros œuvre et second œuvre pour une résidence de prestige à la Haie Vive. Conception parasismique, isolation phonique avancée et intégration de panneaux photovoltaïques.",
      specs: [
        { label: "Surface totale", value: "1 450 m²" },
        { label: "Typologie", value: "Résidentiel haut standing (R+3)" },
        { label: "Durée des travaux", value: "14 mois" },
        { label: "Structure", value: "Béton armé précontraint et double vitrage" }
      ],
      gallery: [
        { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80", caption: "Vue finale de la façade principale (Après)" },
        { url: "https://images.unsplash.com/photo-1541888946425-d0fbb1861564?auto=format&fit=crop&w=900&q=80", caption: "Coulage de la dalle R+2 et ferraillage (Pendant)" },
        { url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80", caption: "Plan d'implantation et modélisation 3D (Étude)" }
      ],
      results: "Ouvrage livré avec 2 semaines d'avance sur le planning, zéro réserve technique à la réception provisoire."
    },
    {
      id: "proj-2",
      title: "Plateforme Logistique & Entrepôt Industriel",
      category: "Études Techniques & Ingénierie",
      status: "En cours d'exécution",
      location: "Sèmè-Podji (Zone Industrielle)",
      client: "Consortium Transit & Logistique Ouest-Afrique",
      coverImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80",
      shortDesc: "Études d'ingénierie et supervision des travaux pour un pôle d'entreposage de 6 500 m² à haute résistance au sol.",
      fullDesc: "Dimensionnement géotechnique des fondations sur sols compressibles en zone côtière, calculs de charpente métallique haute portée (32 mètres sans poteau intermédiaire) et dallage industriel quartzé.",
      specs: [
        { label: "Surface couverte", value: "6 500 m²" },
        { label: "Capacité portante dallage", value: "8 tonnes / m²" },
        { label: "Hauteur sous faîtage", value: "11,5 m" },
        { label: "Portée libre charpente", value: "32 mètres" }
      ],
      gallery: [
        { url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80", caption: "Montage de la structure métallique principale (Pendant)" },
        { url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80", caption: "Terrassement et amélioration de sol par colonnes ballastées" }
      ],
      results: "Avancement conforme au jalon des 65% avec contrôle rigoureux des soudures métalliques par ressuage."
    },
    {
      id: "proj-3",
      title: "Siège Administratif & Bureaux Le Phare (R+7)",
      category: "Études Techniques & Ingénierie",
      status: "En étude",
      location: "Cotonou - Cadjehoun",
      client: "Groupe Financier & Assurance",
      coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
      shortDesc: "Conception architecturale et calcul de structure pour une tour tertiaire bioclimatique avec parking sous-terrain.",
      fullDesc: "Dossier d'exécution technique complet : modélisation BIM Revit, calcul des séismes et du vent, façade intelligente brise-soleil orientée pour réduire la consommation de climatisation de 35%.",
      specs: [
        { label: "Hauteur", value: "R+7 avec sous-sol" },
        { label: "Surface de plancher", value: "4 200 m²" },
        { label: "Places de parking", value: "48 véhicules" },
        { label: "Performance", value: "Façade double peau régulatrice" }
      ],
      gallery: [
        { url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80", caption: "Perspective architecturale de la tour (Rendu 3D)" },
        { url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80", caption: "Plans de coffrage et de ferraillage du sous-sol" }
      ],
      results: "Dépôt officiel du permis de construire validé par la commission d'urbanisme."
    },
    {
      id: "proj-4",
      title: "Diagnostic Pathologique & Réhabilitation d'Hôtel",
      category: "Expertise & Diagnostic Immobilier",
      status: "Réalisé",
      location: "Grand-Popo (Front de Mer)",
      client: "Complexe Balnéaire & Tourisme",
      coverImage: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
      shortDesc: "Diagnostic de corrosion marine des armatures, arrêt des infiltrations en toiture et confortement structurel.",
      fullDesc: "Ce complexe situé en première ligne d'océan présentait d'importants éclats de béton dus aux chlorures marins. Nos experts ont réalisé des sondages sclérométriques, des tests de carbonatation et préconisé un traitement cathodique avec ragréage thixotrope fibré.",
      specs: [
        { label: "Zone traitée", value: "3 800 m² de façades et terrasses" },
        { label: "Technique", value: "Passivation des aciers et enduits hydrofuges" },
        { label: "Durabilité garantie", value: "Protection anticorrosion 15 ans" }
      ],
      gallery: [
        { url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80", caption: "Bâtiment réhabilité avec finitions marines (Après)" },
        { url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80", caption: "Sondage des armatures oxydées avant traitement (Avant)" }
      ],
      results: "Stabilité du bâtiment restaurée à 100%, réouverture de l'hôtel dans les temps pour la saison touristique."
    },
    {
      id: "proj-5",
      title: "Plan de Maintenance & Suivi de 24 Villas Résidentielles",
      category: "Gestion & Valorisation du Patrimoine",
      status: "En cours d'exécution",
      location: "Abomey-Calavi (Arconville)",
      client: "Syndic & Association des Propriétaires",
      coverImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
      shortDesc: "Mise en place d'un carnet d'entretien numérique, inspections techniques trimestrielles et valorisation du domaine.",
      fullDesc: "Prise en charge complète de la surveillance technique du clos et couvert, des réseaux d'évacuation, des systèmes de surpression d'eau et de la voirie interne pour 24 résidences privées.",
      specs: [
        { label: "Nombre de lots", value: "24 villas de haut standing" },
        { label: "Type d'intervention", value: "Maintenance préventive & curative" },
        { label: "Rapports", value: "Audit technique trimestriel numérisé" }
      ],
      gallery: [
        { url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80", caption: "Vue aérienne du lotissement sous contrat de gestion" }
      ],
      results: "Baisse de 40% des pannes d'infrastructures et plus-value patrimoniale estimée à +18%."
    },
    {
      id: "proj-6",
      title: "Audit Humidité & Réfection Immeuble de Rapport (R+4)",
      category: "Expertise & Diagnostic Immobilier",
      status: "Réalisé",
      location: "Porto-Novo",
      client: "Famille Héritiers Dossou",
      coverImage: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=900&q=80",
      shortDesc: "Recherche par caméra thermique des fuites encastrées et réfection complète de l'étanchéité de toiture terrasse.",
      fullDesc: "Résolution définitive des désordres d'infiltration affectant les appartements des étages supérieurs. Reprise de l'étanchéité multicouche bitumineuse avec relevés conformes DTU 43.1.",
      specs: [
        { label: "Surface de toiture", value: "620 m²" },
        { label: "Pathologie traitée", value: "Infiltrations par capillarité et fissures" },
        { label: "Garantie", value: "Garantie décennale d'étanchéité" }
      ],
      gallery: [
        { url: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=900&q=80", caption: "Terrasse réétanchée et traitée avec protection circulable" }
      ],
      results: "Assainissement complet des logements et reprise de la mise en location à 100%."
    },
    {
      id: "proj-7",
      title: "Centre Médical et Médico-Chirurgical Spécialisé",
      category: "Construction & Travaux",
      status: "À venir",
      location: "Parakou",
      client: "Fondation Médico-Sociale",
      coverImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
      shortDesc: "Projet de construction d'une clinique moderne intégrant bloc opératoire, imagerie médicale et hospitalisation.",
      fullDesc: "Projet clé-en-main avec études des fluides médicaux, stérilisation des circuits d'air, groupes électrogènes secourus et système d'autoconsommation solaire de 40 kWc.",
      specs: [
        { label: "Capacité", value: "45 lits & 2 blocs opératoires" },
        { label: "Surface", value: "2 200 m²" },
        { label: "Démarrage prévu", value: "1er Trimestre" }
      ],
      gallery: [
        { url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80", caption: "Esquisse volumétrique du pôle médical" }
      ],
      results: "Financement bouclé et consultations des entreprises sous-traitantes en phase finale."
    },
    {
      id: "proj-8",
      title: "Ouvrage de Drainage & Caniveau Béton Armé",
      category: "Construction & Travaux",
      status: "Réalisé",
      location: "Sékandji / Sèmè-Podji",
      client: "Groupement Riverains & Entreprises Locales",
      coverImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80",
      shortDesc: "Création d'un collecteur d'eaux pluviales de 1,2 km pour désenclaver et assainir la zone résidentielle de Sékandji.",
      fullDesc: "Dimensionnement hydrologique pour une pluie cinquantennale, terrassement en terrain meuble, coffrage et ferraillage d'un caniveau trapézoïdal en béton armé avec dalles de couverture carrossables.",
      specs: [
        { label: "Linéaire", value: "1 200 mètres linéaires" },
        { label: "Section d'écoulement", value: "1,50 m x 1,20 m" },
        { label: "Débit nominal", value: "4,8 m³ / seconde" }
      ],
      gallery: [
        { url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80", caption: "Collecteur en service avec évacuation gravitaire fluide" }
      ],
      results: "Éradication totale des stagnations d'eaux pluviales et accessibilité garantie en saison des pluies."
    }
  ],

  team: [
    {
      name: "Direction Générale & Ingénierie",
      role: "Directeur Général & Ingénieur Génie Civil",
      specialty: "Structures BTP, Calculs Béton Armé & Stratégie Patrimoniale",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
      bio: "Fort de plus de 15 ans d'expérience dans le secteur du génie civil et de l'ingénierie du bâtiment en Afrique de l'Ouest, il impulse l'exigence de qualité et la vision technique de l'entreprise."
    },
    {
      name: "Direction Technique & Études",
      role: "Responsable Bureau d'Études & Conception",
      specialty: "Architecture, Modélisation 3D / BIM & Dessin Technique",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      bio: "Spécialiste de la conception architecturale bioclimatique et de la coordination pluridisciplinaire des plans d'exécution."
    },
    {
      name: "Département Travaux & Chantiers",
      role: "Conducteur Principal de Travaux",
      specialty: "Suivi d'Exécution, Ordonnancement & Sécurité Chantier",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      bio: "Garant du respect rigoureux des délais, de la conformité des matériaux sur site et de la coordination des corps d'état secondaires."
    },
    {
      name: "Pôle Diagnostic & Pathologies",
      role: "Expert Diagnostic Immobilier & Matériaux",
      specialty: "Pathologie du Bâti, Auscultation Non-Destructive & Infiltrations",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
      bio: "Certifié en diagnostic structurel, il intervient sur les désordres complexes d'humidité, fissurations et vétusté des ouvrages."
    }
  ],

  news: [
    {
      id: "news-1",
      title: "Comment prévenir et traiter les infiltrations d'eau en zone côtière au Bénin ?",
      category: "Conseils Techniques",
      date: "14 Novembre 2026",
      readTime: "4 min",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      summary: "L'humidité ascensionnelle et les embruns salins représentent les deux menaces majeures pour les bâtiments à Cotonou et Sèmè-Podji. Découvrez les solutions de nos ingénieurs.",
      content: `La proximité de l'océan et le niveau élevé de la nappe phréatique sur le cordon littoral béninois imposent des mesures rigoureuses dès la conception des fondations.

Les désordres fréquemment rencontrés :
1. Les remontées capillaires dans les soubassements dues à l'absence de coupure de capillarité conforme.
2. L'oxydation prématurée des armatures en acier par pénétration des ions chlorures, provoquant l'éclatement du béton d'enrobage.
3. Les infiltrations sur toitures terrasses mal drainées.

Nos préconisations d'experts :
- Privilégier un enrobage minimal de 4 à 5 cm pour les bétons exposés aux embruns marins.
- Utiliser des adjuvants hydrofuges de masse et des ciments à haute résistance aux sulfates marins.
- Effectuer un diagnostic périodique par caméra thermique infrarouge pour traiter les amorces de fuites avant l'affaiblissement de la structure.`
    },
    {
      id: "news-2",
      title: "Visite de chantier : Avancement de la plateforme logistique de Sèmè-Podji",
      category: "Visite de Chantier",
      date: "02 Novembre 2026",
      readTime: "3 min",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      summary: "Les équipes techniques de ARDI DU PATRIMOINE ont procédé aux contrôles de conformité du ferraillage du dallage haute capacité.",
      content: `La plateforme logistique de 6 500 m² à Sèmè-Podji franchit une étape décisive avec l'achèvement de la première tranche du dallage industriel.

Les tests de portance à la plaque (Plaque de Westergaard) ont confirmé une capacité portante supérieure à 8,5 tonnes par mètre carré, répondant parfaitement aux contraintes d'entreposage lourd.

Les contrôles des soudures de la charpente métallique de 32 mètres de portée ont également été validés sans aucune non-conformité.`
    },
    {
      id: "news-3",
      title: "L'importance du carnet de santé immobilier pour la valorisation de votre patrimoine",
      category: "Gestion de Patrimoine",
      date: "20 Octobre 2026",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      summary: "Un bien entretenu avec rigueur et doté d'un historique technique certifié se revend 15% à 25% plus cher. Explications.",
      content: `Tout comme un dossier médical pour un patient, le carnet de santé immobilier rassemble l'historique complet d'un bâtiment : plans de récolement, dates de réfection de l'étanchéité, bilans électriques, contrôles de fissuration et factures d'entretien.

Pourquoi confier le suivi de son patrimoine à ARDI DU PATRIMOINE ?
- Anticipation des gros travaux pour lisser les dépenses dans le temps.
- Maintien constant du niveau de loyer et satisfaction des locataires.
- Valorisation immédiate lors des négociations de vente ou auprès des organismes bancaires pour un prêt hypothécaire.`
    }
  ]
};

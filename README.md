# 🏢 ARDI DU PATRIMOINE — Site Internet Vitrine & Catalogue de Projets

> **« Nous concevons aujourd’hui ce qui vous inspire demain. »**  
> *ARDI DU PATRIMOINE • CONCEVOIR • ÉTUDIER • RÉALISER*

Site internet vitrine dynamique, moderne et professionnel conçu et développé pour l'entreprise **ARDI DU PATRIMOINE**, spécialisée dans les études techniques et l'ingénierie, la construction et rénovation de bâtiments, l'expertise et le diagnostic immobilier, ainsi que la gestion et valorisation de patrimoine à Cotonou et en République du Bénin.

Le site intègre une galerie dynamique inspirée de l'excellence ergonomique de la référence internationale **Banca Engineering** (`https://banca-engineering.com/projects/`).

---

## 🎨 1. Identité Visuelle & Charte Graphique

Le développement respecte à 100% la charte graphique officielle de l'entreprise :
* **Bleu Nuit (`#0c3f5c`)** : Symbole de confiance, stabilité, professionnalisme et expertise technique.
* **Jaune Doré (`#daaf08`)** : Énergie, dynamisme, optimisme et réussite.
* **Gris Foncé (`#4B5A6B`)** et **Gris Clair (`#E8ECEF`)** : Sobriété et élégance architecturale.
* **Typographie officielle** : *Montserrat* (Google Fonts).
* **Logotypes intégrés** : Version quadri couleur haute définition et version blanc monochrome pour fonds sombres.

---

## 🚀 2. Architecture & Fonctionnalités Réalisées

### A. Site Public (`index.html`)
1. **En-tête & Barre de contact (Topbar)** : Coordonnées en temps réel, e-mail officiel, adresse physique à Sékandji et badge d'ouverture.
2. **Navigation principale & Mobile** : Accueil, À propos, Nos services, Nos projets, Notre équipe, Actualités, Contact, et bouton distinct **« Demander un devis »**.
3. **Bannière d'accueil (Hero)** : Visuel immersif, accroches officielles, statistiques dynamiques animées (45+ projets livrés, 10+ ans d'expertise, 98% satisfaction, 125k m² audités).
4. **Section « À propos »** : Présentation institutionnelle, vision, mission et les **4 engagements majeurs** :
   - *Qualité durable*
   - *Accompagnement personnalisé*
   - *Respect des délais*
   - *Sécurité et fiabilité*
5. **Section « Nos services » (4 Pôles Majeurs)** :
   - *Pôle A : Études techniques et ingénierie* (architecture, calculs béton armé, permis de construire)
   - *Pôle B : Construction et travaux* (gros œuvre, second œuvre, rénovation, OPC)
   - *Pôle C : Expertise et diagnostic immobilier* (fissures, humidité, infiltrations, pathologies du bâti)
   - *Pôle D : Gestion et valorisation du patrimoine* (carnets d'entretien, suivi technique, optimisation d'actifs)
6. **Section « Nos projets / Réalisations » (Galerie dynamique façon Banca Engineering)** :
   - Filtres instantanés par **Statut** (*Tous, Réalisés, En cours d'exécution, En étude, À venir*) avec badges couleurs.
   - Filtres déroulants par **Domaine d'intervention** et **Localisation** (Cotonou, Calavi, Sèmè-Podji, Grand-Popo, Porto-Novo, Parakou...).
   - Recherche textuelle en direct (titre, client, description, ville).
   - **Fiche détaillée interactive (Modale)** : Maître d'ouvrage, descriptif complet, caractéristiques techniques, galerie photographique (Avant / Pendant / Après / Plans), résultats et impact, bouton de demande d'étude similaire pré-rempli.
7. **Section « Notre équipe »** : Profils de la direction générale, du bureau d'études, du département travaux et du pôle diagnostic.
8. **Section « Actualités »** : Conseils d'ingénieurs sur les pathologies en zone côtière, visites de chantiers en direct et gestion de patrimoine. Modale de lecture complète intégrée.
9. **Section « Contact & Demande de Devis »** :
   - Informations physiques et téléphoniques cliquables.
   - Intégration de la carte interactive Google Maps (Sékandji).
   - Formulaire complet de demande d'étude avec simulation de pièce jointe (plans, devis, photos).
   - Passerelle directe de redirection vers WhatsApp avec message pré-formaté.
10. **Bouton d'action flottant WhatsApp** avec animation d'appel à l'action.

---

### B. Espace d'Administration Sécurisé (`admin.html`)
Un tableau de bord complet permettant à l'équipe de ARDI DU PATRIMOINE de gérer le site en toute autonomie :
* **Authentification** : identifiants communiqués séparément à l'équipe (ne pas les publier dans ce dépôt).
* **Gestion des Projets (CRUD)** : Ajouter, modifier, supprimer des projets, changer le statut, la catégorie, les photos et les descriptifs.
* **Boîte de réception des Devis & Contacts** : Consultation des messages reçus, changement de statut (*Nouveau*, *En cours*, *Traité*), réponse directe en un clic sur WhatsApp ou par E-mail.
* **Gestion des Actualités** : Publication et modification d'articles techniques ou retours de chantiers.
* **Paramètres de l'entreprise** : Mise à jour immédiate des numéros de téléphone, emails, adresses et slogans.
* **Sauvegarde & Restauration** : Export en un clic de la base de données au format JSON et importation sans perte de données.

---

## 🛠️ 3. Structure des Fichiers

```text
C:\ARDI\
│
├── index.html                  # Accueil (hero, sommaire des planches, projets à la une)
├── agence.html                 # PL.01 — L'agence (méthode, engagements, implantation)
├── expertises.html             # PL.02 — Les 4 pôles (ancres #pole-a … #pole-d)
├── projets.html                # PL.03 — Registre des projets (filtres, grille / liste)
├── projet.html?id=…            # Fiche détaillée d'un projet
├── equipe.html                 # PL.04 — Équipe et recrutement
├── journal.html                # PL.05 — Journal (notes de chantier)
├── article.html?id=…           # Lecture d'un article
├── contact.html                # PL.06 — Contact et demande d'étude
├── admin.html                  # Tableau de bord d'administration sécurisé
├── server.js                   # Serveur HTTP & API RESTful Node.js (SQLite natif)
├── package.json                # Scripts npm (npm start, npm run dev)
├── README.md                   # Documentation complète
│
├── assets\
│   ├── css\
│   │   ├── site.css            # Design du site public (planches, transitions, responsive)
│   │   └── style.css           # Styles de l'espace d'administration
│   ├── js\
│   │   ├── app.js              # Site public : en-tête / pied de page communs, transitions, logique par page
│   │   ├── admin.js            # Moteur du tableau de bord d'administration
│   │   ├── api.js              # Service client hybride (API backend + LocalStorage)
│   │   └── data.js             # Référentiel initial complet (projets, services, équipe)
│   └── images\
│       ├── logo-color.png      # Logo officiel haute résolution en couleurs
│       ├── logo-white.png      # Logo officiel monochrome blanc
│       └── projects\           # Répertoire pour les futures photographies de chantiers
│
└── data\
    └── ardi.db                 # Base de données relationnelle SQLite persistante
```

---

## 💻 4. Comment Lancer et Utiliser le Site

### Option 1 : Lancement avec le Serveur Node.js (Recommandé)
Le serveur utilise le moteur natif Node.js sans aucune dépendance externe lourde :
```bash
npm start
```
ou
```bash
node server.js
```
* **Accès au site public :** [http://localhost:3000](http://localhost:3000)
* **Accès à l'espace administration :** [http://localhost:3000/admin](http://localhost:3000/admin)

### Option 2 : Lancement Statique Direct (Sans serveur)
Vous pouvez également double-cliquer directement sur `index.html` ou `admin.html` dans n'importe quel navigateur moderne (Chrome, Edge, Firefox, Safari).  
Grâce au module hybride `assets/js/api.js`, toutes les fonctionnalités (filtres, modales, formulaire de devis, panneau d'administration et stockage persistant) fonctionnent automatiquement via le stockage local du navigateur !

---

## 🌐 5. Guide de Déploiement en Ligne

Le site a été conçu pour pouvoir être hébergé sur n'importe quel hébergement professionnel :

1. **Hébergement mutualisé cPanel / Apache / Nginx** :
   - Transférez l'ensemble des dossiers (`assets/`, `index.html`, `admin.html`) par FTP dans le dossier `public_html`.
   - Le site fonctionnera immédiatement en mode statique haute performance avec stockage et export/import autonome.

2. **Serveur VPS / Cloud (Node.js)** :
   - Transférez l'intégralité du dossier.
   - Lancez le serveur en tâche de fond avec `pm2 start server.js --name "ardi-patrimoine"`.
   - Configurez Nginx en Reverse Proxy vers le port 3000 avec un certificat SSL Let's Encrypt gratuit (`certbot`).

3. **Plateformes Cloud Modernes (Netlify, Vercel, Render)** :
   - Connectez votre dépôt Git ou glissez-déposez le dossier.
   - Déploiement instantané sans configuration requise.

---

## 📞 6. Contacts & Support

* **Entreprise :** ARDI DU PATRIMOINE
* **Téléphones :** +229 96 43 68 50 / +229 69 05 38 64
* **E-mail :** ardidupatrimoine@gmail.com
* **Adresse :** Sékandji Maison / EHOUMI C/449, République du Bénin

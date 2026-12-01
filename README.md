# ARDI du Patrimoine — site institutionnel

> « Nous concevons aujourd'hui ce qui vous inspire demain. »
> Concevoir · Étudier · Réaliser

Site de l'entreprise **ARDI du Patrimoine** (Sékandji, Bénin) : études techniques et ingénierie, construction et travaux, expertise et diagnostic immobilier, gestion et valorisation du patrimoine.

- **Technologie** : Next.js 16 (App Router, TypeScript), export 100 % statique
- **Hébergement** : Cloudflare Pages
- **Prochaine étape** : Supabase pour l'administration (projets, articles, demandes de contact)

---

## Démarrer en local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # génère le site statique dans out/
```

Node.js 20 ou plus (le fichier `.node-version` fixe la version 22 pour Cloudflare).

## Déployer sur Cloudflare Pages

Cloudflare → **Workers & Pages → Créer → Pages → Connecter à Git** → dépôt `ardi` :

| Réglage | Valeur |
|---|---|
| Préréglage de framework | Next.js (Static HTML Export) |
| Commande de build | `npm run build` |
| Répertoire de sortie | `out` |
| Branche de production | `main` |

Variable facultative : `NEXT_PUBLIC_SITE_URL` = adresse définitive du site (ex. `https://ardi-patrimoine.com`), utilisée pour les aperçus sur les réseaux sociaux.

Chaque `git push` sur `main` redéploie le site automatiquement.

---

## Pages

| Adresse | Contenu |
|---|---|
| `/` | Accueil : hero avec loupe « du plan à l'ouvrage », aperçu de chaque planche |
| `/agence` | PL. 01 — Approche, méthode en 5 temps, engagements, implantation |
| `/expertises` | PL. 02 — Les 4 pôles (ancres `#pole-a` … `#pole-d`), publics |
| `/projets` | PL. 03 — Registre filtrable (statut, domaine, ville, recherche, grille / liste) |
| `/projets/[id]` | Fiche projet (une page générée par projet) |
| `/equipe` | PL. 04 — Équipe, façon de travailler, recrutement |
| `/journal` | PL. 05 — Notes de chantier |
| `/journal/[id]` | Lecture d'un article |
| `/contact` | PL. 06 — Coordonnées, carte, formulaire |

## Structure

```text
app/                 Pages (App Router) + globals.css (design complet)
components/          SiteShell (en-tête, menu, pied de page « cartouche », dialogue devis,
                     transition entre planches), Registry, Lens, ContactForm…
lib/data.ts          Contenu : entreprise, projets, équipe, articles  ← à remplacer par Supabase
lib/poles.ts         Les 4 pôles d'expertise
lib/requests.ts      Envoi des demandes                              ← point de branchement Supabase
lib/site.ts          Planches, statuts, utilitaires
public/images/       Logos
legacy/              Ancienne version HTML + serveur Node/SQLite + admin (non déployée)
```

## Modifier le contenu (avant Supabase)

Projets, articles et coordonnées se trouvent dans `lib/data.ts`. Après modification : `git push`, Cloudflare redéploie.

## Formulaire de contact

Le site étant statique, le formulaire **prépare** la demande et propose de l'envoyer par **WhatsApp** ou par **e-mail**, déjà rédigée. Avec Supabase, `submitRequest()` dans `lib/requests.ts` enregistrera directement la demande (table `requests`, politique RLS « insertion seule »).

## Contacts

- Téléphones : +229 96 43 68 50 / +229 69 05 38 64
- E-mail : ardidupatrimoine@gmail.com
- Adresse : Sékandji Maison / EHOUMI C/449, République du Bénin

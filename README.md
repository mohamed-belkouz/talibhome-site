# TALIB HOME — Logement étudiant au Maroc 🎓

Site full-stack de location pour étudiants : chambres, studios, appartements en colocation près des universités (35 villes universitaires marocaines).
Next.js + React + TypeScript + Tailwind.

**Architecture données :**
- **Neon PostgreSQL** (gratuit) = base de données des annonces, **propre à TALIB HOME**, séparée de BELORA/ISACQ. Accès serveur uniquement via `DATABASE_URL` et les routes `/api/listings` + `/api/admin/listings`.
- **Supabase** = **authentification uniquement** : Google/e-mail, table `profiles` pour le rôle `admin`, bucket Storage `listing-images` pour l'upload photo Admin. Aucune annonce n'est lue/écrite dans Supabase.

## Fonctionnalités
- Accueil + recherche (ville, type, budget max étudiant, pièces)
- Annonces avec filtres : ville, type, budget, pièces, meublé, wifi, colocation + tri prix/surface
- Page détail : galerie, caractéristiques, équipements, université + distance, caution, durée (année universitaire), contact WhatsApp, carte GPS, biens similaires
- Favoris (navigateur), dépôt d'annonce avec GPS (statut « en attente » dans Neon, validation par l'admin)
- Compte client Google + e-mail (Supabase Auth)
- Admin (profiles.role='admin', vérifié côté serveur) : CRUD annonces Neon, publier les annonces en attente, upload photo
- 12 annonces d'exemple prix étudiant (700–2 200 MAD/mois) — à remplacer par de vraies annonces
- Sans `DATABASE_URL`, le site affiche les annonces d'exemple (mode démo)

## Configuration rapide
- Marque, WhatsApp : `src/lib/config.ts`
- URL du site (SEO) : `SITE_URL` dans le même fichier

## Déploiement (étapes simples)
### 1) Neon (base de données des annonces, gratuite)
1. neon.tech → Sign up (Google/GitHub) → New Project `talibhome` (région Europe proche, ex. Frankfurt).
2. SQL Editor → colle `neon/schema.sql` → Run.
3. SQL Editor → colle `neon/seed.sql` → Run (12 annonces d'exemple).
4. Dashboard → Connection string : copie l'URL **pooled** (`...-pooler...neon.tech...?sslmode=require`). C'est `DATABASE_URL`, à garder secrète.

### 2) Supabase (authentification uniquement)
1. Projet Supabase existant (celui de BELORA convient pour l'auth) ou nouveau projet.
2. Authentication → Providers → Google : activé (Client ID + Secret Google Cloud, redirect `https://TON-PROJET.supabase.co/auth/v1/callback`).
3. Authentication → URL Configuration : ajouter Redirect `https://talibhome-site.vercel.app/compte` (ne pas changer le Site URL de BELORA).
4. Table `profiles` avec rôle : l'admin a `role='admin'` (voir étape 5).
5. Storage : bucket public `listing-images` pour l'upload photo Admin.
6. Project Settings → API : copie **Project URL** et **anon/publishable key**.

### 3) GitHub
Repo public `talibhome-site` : uploader le projet (dossiers `src`, `public`, `neon`, `supabase` + fichiers racine, dont `package.json`/`package-lock.json` avec `@neondatabase/serverless`) → Commit.

### 4) Vercel
1. Importe le repo GitHub (Next.js, racine `./`).
2. Environment Variables (Production + Preview) :
   - `DATABASE_URL` = connection string Neon pooled (**server-only, jamais `NEXT_PUBLIC_`**)
   - `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` (étape 2.6)
3. Deploy, puis vérifier : accueil, `/annonces`, `/publier` (GPS), connexion Google, `/admin` (12 annonces).

### 5) Devenir admin
1. Connecte-toi une fois sur le site avec Google.
2. Supabase → SQL Editor : `update public.profiles set role='admin' where email='TON-EMAIL@gmail.com';`
3. Recharge le site : le menu **Admin** apparaît. Les routes `/api/admin/*` revérifient ce rôle côté serveur à chaque appel.

## API
- `GET /api/listings` — annonces publiées (Neon)
- `POST /api/listings` — dépôt public, forcé en `pending`, champs validés (GPS inclus)
- `GET|POST /api/admin/listings`, `PATCH|DELETE /api/admin/listings/[id]` — admin uniquement (Bearer token Supabase + `profiles.role='admin'`)

## Local
```bash
npm install
cp .env.example .env.local   # DATABASE_URL Neon + clés Supabase auth
npm run dev
```

## Limites
- Pas de paiement en ligne : contact WhatsApp + contrat de bail direct (normal pour le logement étudiant).
- Photos d'exemple = visuels réalistes génériques à remplacer via l'Admin (upload) ou de vraies photos.
- Favoris stockés dans le navigateur.
- Anciennes tables `listings`/`favorites` dans le Supabase partagé BELORA : à supprimer seulement après vérification complète de Neon en production.

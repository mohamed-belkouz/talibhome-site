# TALIB HOME — Logement étudiant au Maroc 🎓

Site full-stack de location pour étudiants : chambres, studios, appartements en colocation près des universités (Fès USMBA/FST, Casablanca, Rabat, Marrakech, Agadir, Tanger, Meknès, Oujda).
Next.js + React + TypeScript + Tailwind, base de données Supabase/PostgreSQL. Même architecture que BELORA.

## Fonctionnalités
- Accueil + recherche (ville, type, budget max étudiant, pièces)
- Annonces avec filtres : ville, type, budget, pièces, meublé, wifi, colocation + tri prix/surface
- Page détail : galerie, caractéristiques, équipements, université + distance, caution, durée (année universitaire), contact WhatsApp, biens similaires
- Favoris (navigateur), dépôt d'annonce (statut « en attente » en base, validation par l'admin)
- Compte client Google + e-mail (Supabase Auth)
- Admin (profiles.role='admin') : CRUD annonces, publier les annonces en attente, upload photo
- 12 annonces d'exemple prix étudiant (700–2 200 MAD/mois) — à remplacer par de vraies annonces
- Sans Supabase configuré, le site affiche les annonces d'exemple (mode démo)

## Configuration rapide
- Marque, WhatsApp, e-mail : `src/lib/config.ts` (⚠️ remplacer le numéro WhatsApp 212600000000)
- URL du site (SEO) : `SITE_URL` dans le même fichier, après déploiement

## Déploiement (étapes simples)
### 1) Supabase (base de données)
1. supabase.com → New project (région eu-west-1), mot de passe base de données à garder pour toi.
2. SQL Editor → colle `supabase/schema.sql` → Run.
3. SQL Editor → colle `supabase/seed.sql` → Run (12 annonces d'exemple).
4. Project Settings → API : copie **Project URL** et **anon/publishable key**.
5. Authentication → Providers → Google : active, colle Client ID + Secret (voir étape 4).
6. Authentication → URL Configuration : Site URL = URL Vercel, Redirect = URL Vercel + `/compte`.

### 2) GitHub
1. Crée un repo public `talibhome-site`.
2. Add file → Upload files → glisse le contenu du projet (dossiers `src`, `public`, `supabase` + fichiers racine) → Commit.

### 3) Vercel
1. vercel.com → Add New Project → importe le repo GitHub.
2. Environment Variables : `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` (valeurs de l'étape 1.4).
3. Deploy. Mets à jour `SITE_URL` dans `src/lib/config.ts` avec l'URL obtenue, re-commit.

### 4) Google OAuth
1. console.cloud.google.com → APIs & Services → Credentials → OAuth Client ID (Web).
2. Authorized redirect URI : `https://TON-PROJET.supabase.co/auth/v1/callback`.
3. Copie Client ID + Secret dans Supabase → Authentication → Google.

### 5) Devenir admin
1. Connecte-toi une fois sur le site avec Google.
2. Supabase → SQL Editor : `update public.profiles set role='admin' where email='TON-EMAIL@gmail.com';`
3. Recharge le site : le menu **Admin** apparaît.

## Local
```bash
npm install
cp .env.example .env.local   # puis remplis les 2 clés
npm run dev
```

## Limites
- Pas de paiement en ligne : contact WhatsApp + contrat de bail direct (normal pour le logement étudiant).
- Photos d'exemple = visuels SVG à remplacer via l'Admin (upload) ou de vraies photos.
- Favoris stockés dans le navigateur (table `favorites` prête en base pour plus tard).

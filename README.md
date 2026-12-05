# Joseph Djogbénou, site personnel

Site personnel bilingue (FR / EN) du Professeur Joseph Djogbénou : accueil, parcours, actualités, publications, galerie, contact, et un espace d'administration réservé à l'équipe.

> **Statut : site officiel (depuis le 5 décembre 2026, domaine josephdjogbenou.org).** Avec `NEXT_PUBLIC_SITE_STATUS=official`, le bandeau « version de travail » disparaît et le site est indexé. Remettre `draft` pour une préproduction.

## Pile technique

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Lucide · Supabase (base, authentification, stockage) · next-intl.

## Démarrer en local

```bash
npm install
cp .env.example .env.local   # puis renseigner les valeurs
npm run dev                  # http://localhost:3000
```

Sans variables Supabase, le site public fonctionne avec les contenus de démonstration de `src/lib/seed.ts`. Ces contenus sont tous sourcés, chaque entrée ayant son `source_url`. L'administration affiche alors un écran de configuration.

## Mettre en place Supabase

1. Créer un projet sur supabase.com et copier l'URL et la clé `anon` dans `.env.local`.
2. Appliquer le schéma : `supabase/migrations/20261204000000_init.sql` puis `20261205000000_publications_buy_url.sql` et `20261205010000_publications_reflexion.sql`, dans cet ordre. Ils créent les tables, les politiques RLS et le bucket `media`. On peut passer par le SQL Editor ou par `supabase db push`.
3. Charger les contenus de départ : `supabase/seed.sql`. Pour le régénérer après une modification de `src/lib/seed.ts`, lancer `npm run seed:sql`.
4. Créer le compte de l'équipe dans Authentication > Users (e-mail et mot de passe), puis l'autoriser :
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'adresse@exemple.org';
   ```
5. Dans Authentication > Providers, désactiver les inscriptions publiques (« Allow new users to sign up ») : le site n'a pas de comptes publics.

### Sécurité

- **RLS sur toutes les tables.** Le public ne lit que les contenus `published`. L'écriture est réservée aux comptes listés dans `public.admins`, via la fonction `is_admin()`.
- **Messages.** Les visiteurs peuvent seulement en déposer. Personne d'autre que les administrateurs ne peut les lire.
- **Validation côté serveur.** Les formulaires sont validés avec zod dans les Server Actions. Les contraintes SQL (longueurs, format d'e-mail) ajoutent un second contrôle.
- **Antispam du formulaire de contact :**
  - un champ piège invisible ;
  - un délai minimal avant l'envoi ;
  - une limitation par adresse IP et par e-mail ;
  - un plafond en base de 5 messages par heure et par adresse.
- **Espace d'administration.** Il vit sous `/admin`, est exclu de l'indexation et est protégé à deux niveaux : par le proxy, qui gère la session, et par une vérification `requireAdmin()` dans chaque page et action.

## Administration (`/admin`)

L'équipe y gère le site sans connaissance technique :

- **Actualités :** publication, modification, suppression, brouillons, mise à la une et photo.
- **Publications :** ouvrages, articles et discours, avec couverture et lien.
- **Galerie :** photos, vidéos intégrées et albums.
- **Chronologie** du parcours, ainsi que les **textes biographiques**.
- **Messages reçus** par le formulaire de contact.
- **Traductions :** chaque contenu a un champ français et un champ anglais. Sans anglais, le français s'affiche.

Les libellés fixes de l'interface (menus, boutons) se trouvent dans `messages/fr.json` et `messages/en.json`.

## Contenus à fournir avant la mise en ligne

- **Photographies.** Le portrait et les photos d'activités proviennent du site de l'Assemblée nationale (assemblee-nationale.bj). Leur utilisation a été autorisée par le demandeur du projet, et elles sont créditées. Elles sont pour l'instant chargées depuis ce site (`next.config.ts`, `remotePatterns`). Avant la mise en ligne, il est recommandé de les téléverser dans Supabase (bucket `media`) via l'administration, pour ne plus dépendre d'un site externe.
- **Couvertures des ouvrages**, si leur reproduction est autorisée.
- **Réseaux sociaux authentifiés.** Ils se renseignent dans `src/lib/site.ts`, et rien ne s'affiche tant que la liste est vide.
- **Mentions légales.** Il faut renseigner l'éditeur, le responsable de la publication et l'hébergeur (passages marqués « À compléter »).
- **Validation de chaque date et fonction** par l'équipe. Les sources publiques sont indiquées dans `src/lib/seed.ts`.

## Déploiement (Vercel recommandé)

1. Importer le dépôt sur Vercel.
2. Renseigner les variables de `.env.example`.
3. Relier le domaine `josephdjogbenou.org`.

Les pages publiques sont régénérées toutes les 5 minutes (ISR). Elles sont aussi rafraîchies immédiatement après chaque modification faite dans l'administration.

## SEO et performances

- **Métadonnées :** dynamiques et Open Graph pour chaque page, avec `hreflang` FR / EN.
- **Fichiers générés :** `sitemap.xml`, `robots.txt`, et un favicon au monogramme.
- **Données structurées Schema.org :** `Person` sur l'accueil et le parcours, `NewsArticle` sur les articles.
- **Images :** `next/image` (AVIF / WebP, chargement différé), polices auto-hébergées par `next/font`.
- **Accessibilité :** lien d'évitement, focus visibles, contrastes AA, animations coupées si l'utilisateur a demandé à réduire les mouvements.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run lint` | ESLint |
| `npm run typecheck` | Vérification TypeScript |
| `npm run seed:sql` | Régénère `supabase/seed.sql` |

Voir aussi [DESIGN.md](DESIGN.md) pour le design system.

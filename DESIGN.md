# Design system

Minimalisme éditorial : grandes institutions universitaires et magazines haut de gamme. Beaucoup d'espace, peu d'ornements, une hiérarchie typographique nette.

## Couleurs (`src/app/globals.css`, `@theme`)

| Jeton | Valeur | Usage |
| --- | --- | --- |
| `ivory` | `#FAF9F6` | Fond principal |
| `ivory-deep` | `#F1EEE7` | Emplacements photo, zones secondaires |
| `night` | `#101D30` | Titres, bouton principal, bandeaux sombres, pied de page |
| `ink` | `#151515` | Texte courant |
| `gold` | `#B39A65` | Filets, monogramme, accents sur fond nuit. Jamais comme texte sur fond ivoire. |
| `gold-ink` | `#7A6538` | Or lisible sur ivoire (surtitres, dates), contraste AA |
| `grey` | `#777777` | Réservé aux grands textes |
| `muted` | `#5E5E5E` | Petits textes secondaires, contraste AA |
| `line` | `#E4DFD4` | Séparateurs |

Pas de dégradés, pas d'ombres marquées, pas de cartes empilées : la séparation se fait par l'espace et par des filets fins.

## Typographie

- **Titres :** Cormorant Garamond (400 à 600). Les tailles `text-display`, `text-h1`, `text-h2` et `text-h3` sont fluides, définies avec `clamp()`.
- **Texte et navigation :** Inter, 16 à 18 px, interligne 1,65 à 1,85.
- **Surtitres** (`.eyebrow`) : Inter 12 px en capitales espacées, couleur `gold-ink`.
- **Lettrine** en Cormorant sur le premier paragraphe des textes éditoriaux (`.prose-editorial`).

## Identité

- **Monogramme « JFD »** (`components/site/Monogram.tsx`, `app/icon.svg`) : trois capitales serif dans un cadre d'un filet or, avec un trait or sous les lettres.
- **Logotype :** le monogramme, suivi du nom en Cormorant.
- **Interdits :** aucun symbole politique, logo de parti ni emblème institutionnel.

## Composants

`.shell` (conteneur, 1280 px max, marges latérales ≥ 20 px), `.btn-primary`, `.link-arrow`, `.link-quiet` (soulignement animé), `.rule-gold`, `.field` (champ à filet inférieur), `Reveal` (apparition au défilement, désactivée si l'utilisateur réduit les animations), `Photo` / `Placeholder` (image ou emplacement clairement identifié), `BookCover`, `NewsCard`, `GalleryGrid` (visionneuse plein écran au clavier), `ShareButtons`.

## Mise en page

- **Grille :** 12 colonnes, compositions asymétriques (7/5, 5/6, 4/8).
- **Marges verticales :** 96 à 128 px entre les sections sur ordinateur.
- **Mobile :** le portrait passe en premier, les colonnes s'empilent et le menu s'ouvre en plein écran.

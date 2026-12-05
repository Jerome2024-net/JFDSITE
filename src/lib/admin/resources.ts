import { NEWS_CATEGORIES, PUBLICATION_KINDS, TIMELINE_DIMENSIONS } from "@/lib/types";

export type FieldType = "text" | "textarea" | "richtext" | "date" | "select" | "checkbox" | "number" | "url" | "image" | "slug";

export type Field = {
  name: string; // nom de colonne, ou nom de base pour un champ bilingue (« title » → title_fr / title_en)
  label: string;
  type: FieldType;
  bilingual?: boolean;
  required?: boolean;
  options?: { value: string; label: string }[];
  help?: string;
  wide?: boolean;
};

export type Resource = {
  slug: string; // segment d'URL dans /admin
  table: "news" | "publications" | "gallery_items" | "timeline_events";
  label: string;
  singular: string;
  hasStatus: boolean;
  order: { column: string; ascending: boolean };
  listColumns: { name: string; label: string }[];
  titleField: string;
  fields: Field[];
  publicPath: string;
};

const opt = (values: readonly string[], labels: Record<string, string>) => values.map((v) => ({ value: v, label: labels[v] ?? v }));

export const RESOURCES: Resource[] = [
  {
    slug: "actualites",
    table: "news",
    label: "Actualités",
    singular: "une actualité",
    hasStatus: true,
    order: { column: "published_at", ascending: false },
    listColumns: [
      { name: "published_at", label: "Date" },
      { name: "category", label: "Catégorie" },
    ],
    titleField: "title_fr",
    publicPath: "/actualites",
    fields: [
      { name: "title", label: "Titre", type: "text", bilingual: true, required: true, wide: true },
      { name: "slug", label: "Adresse de la page (slug)", type: "slug", required: true, help: "Lettres minuscules, chiffres et tirets. Générée depuis le titre si vide." },
      { name: "published_at", label: "Date", type: "date", required: true },
      { name: "category", label: "Catégorie", type: "select", required: true, options: opt(NEWS_CATEGORIES, { institution: "Institution", conference: "Conférence", rencontre: "Rencontre", intervention: "Intervention" }) },
      { name: "excerpt", label: "Résumé", type: "textarea", bilingual: true, required: true, wide: true, help: "Deux ou trois phrases, affichées sur les listes et pour le référencement." },
      { name: "body", label: "Article", type: "richtext", bilingual: true, required: true, wide: true, help: "Séparer les paragraphes par une ligne vide." },
      { name: "image_url", label: "Photographie", type: "image", help: "Photo authentique et autorisée uniquement." },
      { name: "image_credit", label: "Crédit photo", type: "text" },
      { name: "source_url", label: "Lien vers la source", type: "url" },
      { name: "featured", label: "Mettre à la une", type: "checkbox" },
    ],
  },
  {
    slug: "publications",
    table: "publications",
    label: "Publications",
    singular: "une publication",
    hasStatus: true,
    order: { column: "sort", ascending: true },
    listColumns: [
      { name: "kind", label: "Type" },
      { name: "year", label: "Année" },
    ],
    titleField: "title_fr",
    publicPath: "/contributions",
    fields: [
      { name: "title", label: "Titre", type: "text", bilingual: true, required: true, wide: true },
      { name: "kind", label: "Catégorie", type: "select", required: true, options: opt(PUBLICATION_KINDS, { ouvrage: "Ouvrage", article: "Article ou contribution scientifique", discours: "Discours ou conférence", reflexion: "Réflexion (tribune, entretien, essai)" }) },
      { name: "year", label: "Année ou date", type: "text" },
      { name: "publisher", label: "Éditeur, revue ou lieu", type: "text" },
      { name: "description", label: "Description", type: "textarea", bilingual: true, wide: true },
      { name: "cover_url", label: "Couverture", type: "image", help: "Uniquement si sa reproduction est autorisée." },
      { name: "link_url", label: "Lien de consultation (source, fiche)", type: "url" },
      { name: "buy_url", label: "Lien d'achat (libraire ou éditeur)", type: "url", help: "Affiche le bouton « Acheter l'ouvrage ». Uniquement un point de vente vérifié." },
      { name: "sort", label: "Ordre d'affichage", type: "number", help: "Les plus petits nombres apparaissent en premier." },
    ],
  },
  {
    slug: "galerie",
    table: "gallery_items",
    label: "Galerie",
    singular: "une photo ou vidéo",
    hasStatus: true,
    order: { column: "sort", ascending: true },
    listColumns: [
      { name: "album_fr", label: "Album" },
      { name: "taken_on", label: "Date" },
    ],
    titleField: "caption_fr",
    publicPath: "/galerie",
    fields: [
      { name: "caption", label: "Légende", type: "text", bilingual: true, required: true, wide: true },
      { name: "album", label: "Album ou événement", type: "text", bilingual: true, required: true, wide: true },
      { name: "taken_on", label: "Date", type: "date" },
      { name: "media_type", label: "Type", type: "select", required: true, options: [{ value: "image", label: "Photographie" }, { value: "video", label: "Vidéo" }] },
      { name: "media_url", label: "Photographie (ou miniature de la vidéo)", type: "image" },
      { name: "video_url", label: "Lien d'intégration vidéo", type: "url", help: "Exemple : https://www.youtube-nocookie.com/embed/IDENTIFIANT" },
      { name: "credit", label: "Crédit", type: "text" },
      { name: "sort", label: "Ordre d'affichage", type: "number" },
    ],
  },
  {
    slug: "parcours",
    table: "timeline_events",
    label: "Chronologie",
    singular: "une étape",
    hasStatus: false,
    order: { column: "sort", ascending: true },
    listColumns: [
      { name: "period", label: "Période" },
      { name: "dimension", label: "Dimension" },
    ],
    titleField: "title_fr",
    publicPath: "/parcours",
    fields: [
      { name: "period", label: "Période", type: "text", required: true, help: "Exemple : 2016 – 2018" },
      { name: "dimension", label: "Dimension", type: "select", required: true, options: opt(TIMELINE_DIMENSIONS, { academique: "Académique", juridique: "Professionnel et juridique", institutionnel: "Institutionnel" }) },
      { name: "title", label: "Intitulé", type: "text", bilingual: true, required: true, wide: true },
      { name: "description", label: "Précision", type: "textarea", bilingual: true, wide: true },
      { name: "source_url", label: "Source vérifiée", type: "url", help: "Chaque date ou fonction doit renvoyer à une source." },
      { name: "sort", label: "Ordre", type: "number", required: true },
    ],
  },
];

export const getResource = (slug: string) => RESOURCES.find((r) => r.slug === slug);

export const TEXT_KEYS = [
  { key: "presentation", label: "Présentation (page d'accueil)" },
  { key: "bio_academique", label: "Parcours académique" },
  { key: "bio_juridique", label: "Parcours professionnel et juridique" },
  { key: "bio_institutionnel", label: "Parcours institutionnel" },
];

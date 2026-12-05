export type Status = "draft" | "published";

export const NEWS_CATEGORIES = ["institution", "conference", "rencontre", "intervention"] as const;
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export const PUBLICATION_KINDS = ["ouvrage", "article", "discours", "reflexion"] as const;
export type PublicationKind = (typeof PUBLICATION_KINDS)[number];

export const TIMELINE_DIMENSIONS = ["academique", "juridique", "institutionnel"] as const;
export type TimelineDimension = (typeof TIMELINE_DIMENSIONS)[number];

export type News = {
  id: string;
  slug: string;
  category: NewsCategory;
  published_at: string; // AAAA-MM-JJ
  title_fr: string;
  title_en: string | null;
  excerpt_fr: string;
  excerpt_en: string | null;
  body_fr: string;
  body_en: string | null;
  image_url: string | null;
  image_credit: string | null;
  source_url: string | null;
  featured: boolean;
  status: Status;
};

export type Publication = {
  id: string;
  kind: PublicationKind;
  title_fr: string;
  title_en: string | null;
  year: string | null;
  publisher: string | null;
  description_fr: string | null;
  description_en: string | null;
  cover_url: string | null;
  link_url: string | null;
  /** Point de vente vérifié (libraire ou éditeur). */
  buy_url: string | null;
  sort: number;
  status: Status;
};

export type GalleryItem = {
  id: string;
  album_fr: string;
  album_en: string | null;
  caption_fr: string;
  caption_en: string | null;
  taken_on: string | null;
  media_type: "image" | "video";
  media_url: string | null; // image, ou miniature pour une vidéo
  video_url: string | null; // URL d'intégration (YouTube, Vimeo) ou fichier
  credit: string | null;
  width: number | null;
  height: number | null;
  sort: number;
  status: Status;
};

export type TimelineEvent = {
  id: string;
  dimension: TimelineDimension;
  period: string;
  title_fr: string;
  title_en: string | null;
  description_fr: string | null;
  description_en: string | null;
  source_url: string | null;
  sort: number;
};

export type SiteText = {
  key: string;
  body_fr: string;
  body_en: string | null;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  read: boolean;
  created_at: string;
};

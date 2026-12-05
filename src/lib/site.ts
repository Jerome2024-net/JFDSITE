export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://josephdjogbenou.org").replace(/\/$/, "");

/** Tant que le site n'est pas validé officiellement, un bandeau le signale. */
export const IS_OFFICIAL = process.env.NEXT_PUBLIC_SITE_STATUS === "official";

/**
 * Réseaux sociaux authentifiés. Laisser vide tant que les comptes officiels
 * ne sont pas confirmés par l'équipe : rien n'est alors affiché.
 */
export const SOCIAL_LINKS: { label: string; href: string }[] = [
  // { label: "LinkedIn", href: "https://www.linkedin.com/in/…" },
];

export const NAV_ITEMS = [
  { key: "home", href: "/" },
  { key: "parcours", href: "/parcours" },
  { key: "actualites", href: "/actualites" },
  { key: "contributions", href: "/contributions" },
  { key: "galerie", href: "/galerie" },
  { key: "contact", href: "/contact" },
] as const;

export function formatDate(iso: string, locale: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "fr-FR", { ...opts, timeZone: "UTC" }).format(Date.UTC(y, m - 1, d || 1));
}

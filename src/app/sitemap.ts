import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllNewsSlugs } from "@/lib/content";
import { localizedPath } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["/", "/parcours", "/actualites", "/contributions", "/galerie", "/contact", "/mentions-legales", "/confidentialite"];
  const news = await getAllNewsSlugs();
  const entry = (path: string, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${localizedPath(routing.defaultLocale, path)}`,
    lastModified: lastModified ?? new Date(),
    alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}${localizedPath(l, path)}`])) },
  });
  return [...pages.map((p) => entry(p)), ...news.map((n) => entry(`/actualites/${n.slug}`, n.published_at))];
}

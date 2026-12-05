import "server-only";
import { isSupabaseConfigured } from "./supabase/config";
import { createPublicClient } from "./supabase/server";
import { seedGallery, seedNews, seedPublications, seedTexts, seedTimeline } from "./seed";
import type { GalleryItem, News, NewsCategory, Publication, SiteText, TimelineEvent } from "./types";

export const NEWS_PAGE_SIZE = 6;

/** Renvoie la version traduite d'un champ bilingue (repli sur le français). */
export function tr<T extends Record<string, unknown>>(row: T, field: string, locale: string): string {
  const v = row[`${field}_${locale}`] ?? row[`${field}_fr`];
  return typeof v === "string" ? v : "";
}

async function query<T>(fallback: T, run: (db: ReturnType<typeof createPublicClient>) => PromiseLike<{ data: unknown; error: unknown }>): Promise<T> {
  if (!isSupabaseConfigured) return fallback;
  const { data, error } = await run(createPublicClient());
  if (error) {
    console.error("[content]", error);
    return fallback;
  }
  return (data ?? fallback) as T;
}

export async function getNewsList(opts: { page?: number; category?: NewsCategory | null } = {}) {
  const page = Math.max(1, opts.page ?? 1);
  const from = (page - 1) * NEWS_PAGE_SIZE;
  if (!isSupabaseConfigured) {
    const all = seedNews
      .filter((n) => n.status === "published" && (!opts.category || n.category === opts.category))
      .sort((a, b) => b.published_at.localeCompare(a.published_at));
    return { items: all.slice(from, from + NEWS_PAGE_SIZE), total: all.length, page };
  }
  let q = createPublicClient()
    .from("news")
    .select("*", { count: "exact" })
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .range(from, from + NEWS_PAGE_SIZE - 1);
  if (opts.category) q = q.eq("category", opts.category);
  const { data, count, error } = await q;
  if (error) console.error("[content]", error);
  return { items: (data ?? []) as News[], total: count ?? 0, page };
}

export async function getLatestNews(limit = 3): Promise<News[]> {
  return query(
    seedNews.filter((n) => n.status === "published").sort((a, b) => b.published_at.localeCompare(a.published_at)).slice(0, limit),
    (db) => db.from("news").select("*").eq("status", "published").order("published_at", { ascending: false }).limit(limit),
  );
}

export async function getFeaturedNews(): Promise<News | null> {
  const rows = await query(
    seedNews.filter((n) => n.featured && n.status === "published"),
    (db) => db.from("news").select("*").eq("status", "published").eq("featured", true).order("published_at", { ascending: false }).limit(1),
  );
  return rows[0] ?? null;
}

export async function getNewsBySlug(slug: string): Promise<News | null> {
  const rows = await query(
    seedNews.filter((n) => n.slug === slug && n.status === "published"),
    (db) => db.from("news").select("*").eq("status", "published").eq("slug", slug).limit(1),
  );
  return rows[0] ?? null;
}

export async function getAllNewsSlugs(): Promise<{ slug: string; published_at: string }[]> {
  return query(
    seedNews.filter((n) => n.status === "published").map(({ slug, published_at }) => ({ slug, published_at })),
    (db) => db.from("news").select("slug, published_at").eq("status", "published"),
  );
}

export async function getPublications(): Promise<Publication[]> {
  return query(
    seedPublications.filter((p) => p.status === "published").sort((a, b) => a.sort - b.sort),
    (db) => db.from("publications").select("*").eq("status", "published").order("sort"),
  );
}

export async function getGallery(): Promise<GalleryItem[]> {
  return query(
    seedGallery.filter((g) => g.status === "published"),
    (db) => db.from("gallery_items").select("*").eq("status", "published").order("sort"),
  );
}

export async function getTimeline(): Promise<TimelineEvent[]> {
  return query(seedTimeline, (db) => db.from("timeline_events").select("*").order("sort"));
}

export async function getTexts(): Promise<Record<string, SiteText>> {
  const rows = await query(seedTexts, (db) => db.from("site_texts").select("*"));
  return Object.fromEntries(rows.map((r) => [r.key, r]));
}

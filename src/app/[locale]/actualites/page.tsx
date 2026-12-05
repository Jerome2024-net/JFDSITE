import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getFeaturedNews, getNewsList, NEWS_PAGE_SIZE } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { NEWS_CATEGORIES, type NewsCategory } from "@/lib/types";
import { PageHeader } from "@/components/site/PageHeader";
import { NewsCard } from "@/components/site/NewsCard";
import { Reveal } from "@/components/site/Reveal";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ page?: string; categorie?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "news" });
  return pageMetadata({ locale, path: "/actualites", title: t("title"), description: t("intro") });
}

export default async function NewsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const t = await getTranslations("news");
  const category = NEWS_CATEGORIES.includes(sp.categorie as NewsCategory) ? (sp.categorie as NewsCategory) : null;
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);

  const showFeatured = !category && page === 1;
  const featured = showFeatured ? await getFeaturedNews() : null;
  const { items, total } = await getNewsList({ page, category });
  const list = featured ? items.filter((n) => n.id !== featured.id) : items;
  const pages = Math.max(1, Math.ceil(total / NEWS_PAGE_SIZE));

  const href = (p: number, c: NewsCategory | null) => {
    const q = new URLSearchParams();
    if (c) q.set("categorie", c);
    if (p > 1) q.set("page", String(p));
    const s = q.toString();
    return s ? `/actualites?${s}` : "/actualites";
  };

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />

      {featured && (
        <section className="border-t border-line">
          <div className="shell py-12 md:py-20">
            <p className="eyebrow mb-8">{t("featured")}</p>
            <Reveal>
              <NewsCard item={featured} size="lg" priority />
            </Reveal>
          </div>
        </section>
      )}

      <section className="border-t border-line">
        <div className="shell py-12 md:py-20">
          <nav aria-label={t("title")} className="-mx-1 flex gap-1 overflow-x-auto pb-2">
            {[null, ...NEWS_CATEGORIES].map((c) => {
              const active = c === category;
              return (
                <Link
                  key={c ?? "all"}
                  href={href(1, c)}
                  aria-current={active ? "page" : undefined}
                  className={`shrink-0 px-4 py-2.5 text-sm transition-colors ${active ? "bg-night text-ivory" : "text-muted hover:text-night"}`}
                >
                  {c ? t(`categories.${c}`) : t("all")}
                </Link>
              );
            })}
          </nav>

          {list.length === 0 ? (
            <p className="mt-16 font-serif text-h3 text-muted">{t("empty")}</p>
          ) : (
            <div className="mt-10 grid gap-x-10 gap-y-12 md:mt-14 md:gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {list.map((n, i) => (
                <Reveal key={n.id} delay={(i % 3) * 0.06}>
                  <NewsCard item={n} size="md" />
                </Reveal>
              ))}
            </div>
          )}

          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-14 flex items-center justify-between md:mt-20 border-t border-line pt-8 text-sm">
              {page > 1 ? <Link href={href(page - 1, category)} rel="prev" className="link-arrow">← {t("previous")}</Link> : <span />}
              <span className="text-muted">{t("page", { page, total: pages })}</span>
              {page < pages ? <Link href={href(page + 1, category)} rel="next" className="link-arrow">{t("next")} →</Link> : <span />}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}

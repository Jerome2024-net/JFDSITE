import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getAllNewsSlugs, getLatestNews, getNewsBySlug, tr } from "@/lib/content";
import { JsonLd, localizedPath, pageMetadata } from "@/lib/seo";
import { formatDate, SITE_URL } from "@/lib/site";
import { Photo } from "@/components/site/Photo";
import { ShareButtons } from "@/components/site/ShareButtons";
import { NewsCard } from "@/components/site/NewsCard";

export const revalidate = 300;

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllNewsSlugs();
  return routing.locales.flatMap((locale) => slugs.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = await getNewsBySlug(slug);
  if (!item) return {};
  return {
    ...pageMetadata({ locale, path: `/actualites/${slug}`, title: tr(item, "title", locale), description: tr(item, "excerpt", locale), image: item.image_url, type: "article" }),
  };
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const item = await getNewsBySlug(slug);
  if (!item) notFound();
  const t = await getTranslations("news");
  const tc = await getTranslations("common");
  const title = tr(item, "title", locale);
  const url = `${SITE_URL}${localizedPath(locale, `/actualites/${slug}`)}`;
  const related = (await getLatestNews(4)).filter((n) => n.id !== item.id).slice(0, 2);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: title,
          datePublished: item.published_at,
          inLanguage: locale,
          description: tr(item, "excerpt", locale),
          mainEntityOfPage: url,
          about: { "@type": "Person", name: "Joseph Djogbénou" },
          ...(item.image_url ? { image: [item.image_url] } : {}),
          ...(item.source_url ? { isBasedOn: item.source_url } : {}),
        }}
      />
      <header className="shell pb-10 pt-8 md:pb-12 md:pt-20">
        <Link href="/actualites" className="link-quiet text-sm text-muted">← {t("title")}</Link>
        <div className="mt-8 flex items-center gap-3 text-xs md:mt-10 tracking-[0.08em] text-muted">
          <time dateTime={item.published_at}>{formatDate(item.published_at, locale)}</time>
          <span className="h-px w-4 bg-gold" aria-hidden="true" />
          <span className="uppercase tracking-[0.18em] text-gold-ink">{t(`categories.${item.category}`)}</span>
        </div>
        <h1 className="mt-5 max-w-[22ch] font-serif text-h1 md:mt-6 text-night">{title}</h1>
        <p className="mt-6 max-w-[58ch] font-serif text-[1.2rem] italic sm:text-[1.45rem] md:mt-8 leading-snug text-ink/80">{tr(item, "excerpt", locale)}</p>
      </header>

      <div className="shell">
        <Photo src={item.image_url} alt={title} label={title} credit={item.image_credit} priority sizes="100vw" className="aspect-[16/9] max-h-[70vh] w-full md:aspect-[21/9]" />
      </div>

      <div className="shell grid gap-10 py-12 md:gap-12 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:col-start-3">
          <div className="prose-editorial text-[1.02rem] leading-[1.75] md:text-[1.12rem] md:leading-[1.85] text-ink/90">
            {tr(item, "body", locale)
              .split(/\n{2,}/)
              .map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {item.source_url ? (
            <p className="mt-10 text-sm text-muted">
              {tc("source")} :{" "}
              <a href={item.source_url} target="_blank" rel="noopener noreferrer" className="link-quiet text-night">
                {t("originalSource")} ↗
              </a>
            </p>
          ) : null}
          <div className="mt-12 border-t border-line pt-8">
            <ShareButtons url={url} title={title} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line">
          <div className="shell py-14 md:py-20">
            <h2 className="font-serif text-h2 text-night">{t("related")}</h2>
            <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-2 md:gap-12">
              {related.map((n) => (
                <NewsCard key={n.id} item={n} size="md" />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

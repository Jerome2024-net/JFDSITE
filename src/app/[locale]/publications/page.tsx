import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPublications, tr } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import { BOOKSTORE_AUTHOR_URL } from "@/lib/seed";
import { PUBLICATION_KINDS } from "@/lib/types";
import { PageHeader } from "@/components/site/PageHeader";
import { BookCover } from "@/components/site/BookCover";
import { Reveal } from "@/components/site/Reveal";
import { DomainList, countAttr, workStats } from "@/components/site/IntellectualWork";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "publications" });
  return pageMetadata({ locale, path: "/publications", title: t("title"), description: t("intro") });
}

export default async function PublicationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("publications");
  const pubs = await getPublications();

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <section className="border-t border-line bg-ivory-deep/60">
        <div className="shell grid gap-10 py-14 lg:grid-cols-12 lg:items-center">
          <dl className="grid grid-cols-3 gap-4 sm:gap-6 lg:col-span-6">
            {workStats(pubs, locale).map(([v, l]) => (
              <div key={l}>
                <dt className="font-serif text-[1.45rem] leading-none min-[375px]:text-[1.85rem] text-night sm:text-[2.6rem]" {...countAttr(v)}>{v}</dt>
                <dd className="mt-2 text-[0.78rem] leading-snug text-muted hyphens-auto [overflow-wrap:anywhere] min-[375px]:text-sm min-[375px]:[overflow-wrap:normal]">{l}</dd>
              </div>
            ))}
          </dl>
          <div className="lg:col-span-6">
            <p className="eyebrow">{t("domains")}</p>
            <div className="mt-4">
              <DomainList locale={locale} />
            </div>
            <a href={BOOKSTORE_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="link-arrow mt-8 text-sm text-night">
              {t("bookstore")} ↗
            </a>
          </div>
        </div>
      </section>
      {PUBLICATION_KINDS.map((kind) => {
        const items = pubs.filter((p) => p.kind === kind);
        return (
          <section key={kind} id={kind} className="scroll-mt-24 border-t border-line">
            <div className="shell grid gap-10 py-20 lg:grid-cols-12">
              <h2 className="font-serif text-h2 text-night lg:col-span-3">{t(kind)}</h2>
              <div className="lg:col-span-9">
                {items.length === 0 ? (
                  <p className="text-muted">{t("empty")}</p>
                ) : kind === "ouvrage" ? (
                  <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((p) => (
                      <li key={p.id}>
                        <Reveal>
                          <div className="max-w-[15rem]">
                            <BookCover title={tr(p, "title", locale)} year={p.year} cover={p.cover_url} />
                          </div>
                          <p className="mt-5 text-xs uppercase tracking-[0.18em] text-gold-ink">{[p.year, p.publisher].filter(Boolean).join(" · ")}</p>
                          <h3 className="mt-2 font-serif text-[1.4rem] leading-snug text-night">{tr(p, "title", locale)}</h3>
                          {tr(p, "description", locale) ? <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{tr(p, "description", locale)}</p> : null}
                          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                            {p.buy_url ? (
                              <a href={p.buy_url} target="_blank" rel="noopener noreferrer" className="btn-buy">
                                {t("buy")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </a>
                            ) : null}
                            {p.link_url && p.link_url !== p.buy_url ? (
                              <a href={p.link_url} target="_blank" rel="noopener noreferrer" className="link-arrow text-sm text-night">
                                {t("consult")} ↗
                              </a>
                            ) : null}
                          </div>
                        </Reveal>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="divide-y divide-line border-y border-line">
                    {items.map((p) => (
                      <li key={p.id} className="grid gap-3 py-8 md:grid-cols-[7rem_1fr_auto] md:gap-8">
                        <span className="font-serif text-[1.5rem] leading-none text-gold-ink">{p.year ?? ""}</span>
                        <div>
                          <h3 className="font-serif text-[1.4rem] leading-snug text-night">{tr(p, "title", locale)}</h3>
                          {p.publisher ? <p className="mt-1 text-sm text-muted">{p.publisher}</p> : null}
                          {tr(p, "description", locale) ? <p className="mt-3 max-w-[64ch] text-[0.95rem] leading-relaxed text-muted">{tr(p, "description", locale)}</p> : null}
                        </div>
                        {p.link_url ? (
                          <a href={p.link_url} target="_blank" rel="noopener noreferrer" className="link-arrow self-start text-sm text-night">
                            {t("consult")} ↗
                          </a>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}

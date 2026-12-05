import { getTranslations } from "next-intl/server";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BOOKSTORE_AUTHOR_URL } from "@/lib/seed";
import { Link } from "@/i18n/navigation";
import { tr } from "@/lib/content";
import type { Publication } from "@/lib/types";
import { BookCover } from "./BookCover";
import { Reveal } from "./Reveal";

/** Domaines attestés par les titres publiés (voir src/lib/seed.ts). */
export const DOMAINS = {
  fr: ["Droit OHADA", "Voies d'exécution", "Procédure civile et pénale", "Théorie générale du droit", "Justice et procès", "Droit foncier"],
  en: ["OHADA law", "Enforcement proceedings", "Civil and criminal procedure", "General theory of law", "Justice and trial", "Land law"],
};

export function workStats(pubs: Publication[], locale: string) {
  const fr = locale === "fr";
  const n = (k: Publication["kind"]) => pubs.filter((p) => p.kind === k).length;
  return [
    [String(n("ouvrage")), fr ? "ouvrages et rapports" : "books and reports"],
    [String(n("article")), fr ? "articles et contributions" : "articles and chapters"],
    [String(n("discours")), fr ? "communications et conférences" : "papers and lectures"],
  ] as [string, string][];
}

export const countAttr = (v: string) => (/^\d+$/.test(v) ? { "data-count": v } : {});

export function DomainList({ locale, dark = false }: { locale: string; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {DOMAINS[locale === "en" ? "en" : "fr"].map((d) => (
        <li key={d} className={`chip border px-2.5 py-1 text-[0.74rem] sm:px-3 sm:py-1.5 sm:text-[0.78rem] tracking-[0.04em] ${dark ? "border-ivory/20 text-ivory/85" : "border-line text-ink/80"}`}>
          {d}
        </li>
      ))}
    </ul>
  );
}

/** Section d'accueil : travaux et publications mis en avant. */
export async function IntellectualWork({ pubs, locale }: { pubs: Publication[]; locale: string }) {
  const t = await getTranslations("home");
  const tp = await getTranslations("publications");
  const books = pubs.filter((p) => p.kind === "ouvrage");
  const withCover = books.filter((p) => p.cover_url);
  const [lead, ...others] = withCover.length ? withCover : books;
  if (!lead) return null;
  const shelf = others.slice(0, 4);
  const stats = workStats(pubs, locale);

  return (
    <section className="bg-night text-ivory">
      <div className="shell py-16 md:py-32">
        <div className="grid gap-10 md:gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow !text-gold">{t("workEyebrow")}</p>
            <h2 className="mt-4 font-serif text-h1 md:mt-5">{t("workTitle")}</h2>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-ivory/80 md:mt-6 md:text-[1.05rem]">{t("workIntro")}</p>
            <dl className="mt-8 grid grid-cols-3 gap-4 sm:gap-6 border-t border-ivory/15 pt-7 md:mt-10 md:pt-8">
              {stats.map(([v, l]) => (
                <div key={l}>
                  <dt className="font-serif text-[1.45rem] leading-none min-[375px]:text-[1.85rem] text-ivory sm:text-[2.1rem]" {...countAttr(v)}>{v}</dt>
                  <dd className="mt-2 text-[0.75rem] leading-snug text-ivory/65 hyphens-auto [overflow-wrap:anywhere] min-[375px]:text-[0.8rem] min-[375px]:[overflow-wrap:normal]">{l}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 md:mt-10">
              <DomainList locale={locale} dark />
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-12">
              <Link href="/contributions" className="link-arrow text-ivory">
                {t("allPubs")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={BOOKSTORE_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="link-arrow text-ivory/80">
                {tp("bookstore")} ↗
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal className="grid gap-8 sm:grid-cols-[minmax(0,13rem)_1fr] sm:items-end">
              <div className="w-full max-w-[11rem] sm:max-w-[13rem]">
                <BookCover title={tr(lead, "title", locale)} year={lead.year} cover={lead.cover_url} dark />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold">{t("latestBook")}</p>
                <h3 className="mt-3 font-serif text-[1.5rem] leading-tight sm:text-[1.9rem]">{tr(lead, "title", locale)}</h3>
                <p className="mt-2 text-sm text-ivory/65">{[lead.publisher, lead.year].filter(Boolean).join(", ")}</p>
                {tr(lead, "description", locale) ? <p className="mt-4 max-w-[48ch] text-[0.95rem] leading-relaxed text-ivory/75">{tr(lead, "description", locale)}</p> : null}
                {lead.buy_url ? (
                  <a href={lead.buy_url} target="_blank" rel="noopener noreferrer" className="btn-buy btn-buy--dark mt-6">
                    {tp("buy")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </Reveal>
            {shelf.length > 0 && (
              <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 border-t border-ivory/15 pt-8 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-10 md:mt-14 md:pt-10">
                {shelf.map((p, i) => (
                  <li key={p.id}>
                    <Reveal delay={0.06 * i}>
                      <BookCover title={tr(p, "title", locale)} year={p.year} cover={p.cover_url} dark />
                      <p className="mt-3 text-[0.7rem] uppercase tracking-[0.16em] text-gold">{p.year}</p>
                      <p className="mt-1 line-clamp-3 font-serif text-[1rem] sm:text-[1.05rem] leading-snug text-ivory/90">{tr(p, "title", locale)}</p>
                      {p.buy_url ? (
                        <a href={p.buy_url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-[0.8rem] text-gold transition-colors hover:text-ivory">
                          {tp("buyShort")} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

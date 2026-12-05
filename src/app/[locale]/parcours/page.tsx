import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getTexts, getTimeline, tr } from "@/lib/content";
import { JsonLd, pageMetadata, personJsonLd } from "@/lib/seo";
import { TIMELINE_DIMENSIONS } from "@/lib/types";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "parcours" });
  return pageMetadata({ locale, path: "/parcours", title: t("title"), description: t("intro"), type: "profile" });
}

export default async function ParcoursPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("parcours");
  const tc = await getTranslations("common");
  const [texts, timeline] = await Promise.all([getTexts(), getTimeline()]);

  return (
    <>
      <JsonLd data={personJsonLd(locale)} />
      <PageHeader eyebrow="Joseph Fifamè DJOGBENOU" title={t("title")} intro={t("intro")} />

      <section className="border-t border-line">
        <div className="shell py-20 md:py-28">
          <ol className="divide-y divide-line border-y border-line">
            {TIMELINE_DIMENSIONS.map((d, i) => {
              const text = texts[`bio_${d}`];
              return (
                <li key={d}>
                  <Reveal delay={i * 0.06} className="grid gap-6 py-12 md:grid-cols-12 md:gap-10 md:py-16">
                    <div className="flex items-baseline gap-5 md:col-span-5 lg:col-span-4">
                      <span className="w-12 shrink-0 font-serif text-[2.25rem] leading-none text-gold md:w-14 md:text-[2.75rem]" aria-hidden="true">
                        {["I", "II", "III"][i]}
                      </span>
                      <h2 className="font-serif text-h3 leading-tight text-night">{t(d)}</h2>
                    </div>
                    <p className="max-w-[62ch] text-[1.05rem] leading-[1.8] text-ink/85 md:col-span-7 lg:col-span-7 lg:col-start-6">
                      {text ? tr(text, "body", locale) : ""}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="border-t border-line bg-ivory-deep/60">
        <div className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="font-serif text-h1 text-night">{t("chronology")}</h2>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">{t("sourcesNote")}</p>
            </div>
          </div>
          <ol className="relative lg:col-span-7 lg:col-start-6">
            <span className="absolute bottom-2 left-[5.5rem] top-2 w-px bg-gold/50 md:left-[7.5rem]" aria-hidden="true" />
            {timeline.map((e) => (
              <li key={e.id} className="relative grid grid-cols-[5.5rem_1fr] gap-x-8 pb-12 last:pb-0 md:grid-cols-[7.5rem_1fr]">
                <span className="pt-1 font-serif text-[1.35rem] leading-tight text-night tabular-nums">{e.period}</span>
                <span className="absolute left-[5.5rem] top-[0.7rem] h-2 w-2 -translate-x-1/2 rotate-45 bg-gold md:left-[7.5rem]" aria-hidden="true" />
                <div className="pl-2">
                  <p className="text-[0.7rem] uppercase tracking-[0.2em] text-gold-ink">{t(e.dimension)}</p>
                  <h3 className="mt-2 font-serif text-[1.45rem] leading-snug text-night">{tr(e, "title", locale)}</h3>
                  {tr(e, "description", locale) ? <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{tr(e, "description", locale)}</p> : null}
                  {e.source_url ? (
                    <a href={e.source_url} target="_blank" rel="noopener noreferrer" className="link-quiet mt-2 inline-block text-xs text-muted">
                      {tc("source")} ↗
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

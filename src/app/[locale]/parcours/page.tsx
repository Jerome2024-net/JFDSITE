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
      <PageHeader eyebrow="Joseph Fifamin DJOGBENOU" title={t("title")} intro={t("intro")} />

      <section className="border-t border-line">
        <div className="shell py-12 md:py-28">
          <ol className="divide-y divide-line border-y border-line">
            {TIMELINE_DIMENSIONS.map((d, i) => {
              const text = texts[`bio_${d}`];
              return (
                <li key={d}>
                  <Reveal delay={i * 0.06} className="grid gap-4 py-8 md:grid-cols-12 md:gap-10 md:py-16">
                    <div className="flex items-baseline gap-4 md:col-span-5 lg:col-span-4">
                      <span className="w-9 shrink-0 font-serif text-[1.75rem] leading-none text-gold md:w-14 md:text-[2.75rem]" aria-hidden="true">
                        {["I", "II", "III"][i]}
                      </span>
                      <h2 className="font-serif text-h3 leading-tight text-night">{t(d)}</h2>
                    </div>
                    <p className="max-w-[62ch] text-base leading-[1.7] text-ink/85 md:text-[1.05rem] md:leading-[1.8] md:col-span-7 lg:col-span-7 lg:col-start-6">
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
        <div className="shell grid gap-8 py-16 md:gap-12 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="font-serif text-h1 text-night">{t("chronology")}</h2>
              <p className="mt-4 max-w-xs text-sm md:mt-6 leading-relaxed text-muted">{t("sourcesNote")}</p>
            </div>
          </div>
          <ol className="relative lg:col-span-7 lg:col-start-6">
            <span className="absolute bottom-2 left-[3.75rem] top-2 w-px bg-gold/50 md:left-[7.5rem]" aria-hidden="true" />
            {timeline.map((e) => (
              <li key={e.id} className="relative grid grid-cols-[3.75rem_1fr] gap-x-4 pb-9 last:pb-0 md:gap-x-8 md:pb-12 md:grid-cols-[7.5rem_1fr]">
                <span className="pt-1 font-serif text-[1rem] leading-tight md:text-[1.35rem] text-night tabular-nums">{e.period}</span>
                <span className="absolute left-[3.75rem] top-[0.6rem] h-2 w-2 -translate-x-1/2 rotate-45 bg-gold md:left-[7.5rem]" aria-hidden="true" />
                <div className="md:pl-2">
                  <p className="text-[0.68rem] uppercase tracking-[0.14em] text-gold-ink md:text-[0.7rem] md:tracking-[0.2em]">{t(e.dimension)}</p>
                  <h3 className="mt-2 font-serif text-[1.25rem] leading-snug md:text-[1.45rem] text-night">{tr(e, "title", locale)}</h3>
                  {tr(e, "description", locale) ? <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{tr(e, "description", locale)}</p> : null}
                  {e.source_url ? (
                    <a href={e.source_url} target="_blank" rel="noopener noreferrer" className="link-quiet -my-1 mt-1 inline-block py-2 text-xs text-muted">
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

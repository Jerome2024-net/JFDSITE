import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  getGallery,
  getLatestNews,
  getPublications,
  getTexts,
  tr,
} from "@/lib/content";
import { PORTRAIT_IMAGE } from "@/lib/seed";
import { JsonLd, pageMetadata, personJsonLd } from "@/lib/seo";
import { NewsCard } from "@/components/site/NewsCard";
import { BookCover } from "@/components/site/BookCover";
import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: "/",
    description: t("description"),
    image: PORTRAIT_IMAGE.src,
    type: "profile",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tc = await getTranslations("common");
  const [news, pubs, gallery, texts] = await Promise.all([
    getLatestNews(3),
    getPublications(),
    getGallery(),
    getTexts(),
  ]);
  const [lead, ...rest] = news;

  return (
    <>
      <JsonLd data={personJsonLd(locale)} />

      {/* ── Ouverture ─────────────────────────────────────────── */}
      <section className="shell grid items-center gap-12 pb-20 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        <div className="order-2 lg:order-1 lg:col-span-7 lg:pr-8">
          <Reveal>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h1 className="mt-6 font-serif text-display text-night">
              Joseph <span className="italic">Fifamè</span>
              <br />
              <span className="tracking-[0.02em]">DJOGBENOU</span>
            </h1>
            <span className="rule-gold mt-8" aria-hidden="true" />
            <p className="mt-8 max-w-[30ch] font-serif text-[1.6rem] italic leading-snug text-ink/85 md:text-[1.9rem]">
              {t("tagline")}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/parcours" className="btn-primary">
                {t("ctaPrimary")}{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/actualites" className="link-arrow text-night">
                {t("ctaSecondary")}
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-5">
          <figure className="relative mx-auto w-full max-w-[22rem] lg:ml-auto lg:mr-0">
            <div className="border border-gold/70 p-2.5 md:p-3">
              <div className="relative aspect-[4/5] overflow-hidden bg-ivory-deep">
                <Image
                  src={PORTRAIT_IMAGE.src}
                  alt={t("portraitAlt")}
                  fill
                  priority
                  sizes="(min-width: 1024px) 22rem, 80vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
            {PORTRAIT_IMAGE.credit && (
              <figcaption className="mt-4 text-[0.7rem] leading-snug text-muted">
                {tc("credit")} : {PORTRAIT_IMAGE.credit}
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      {/* ── Présentation ─────────────────────────────────────── */}
      <section className="border-t border-line bg-ivory">
        <div className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">{t("presentationEyebrow")}</p>
            <h2 className="mt-5 font-serif text-h1 text-night">
              {t("presentationTitle")}
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
            <div className="prose-editorial text-[1.12rem] leading-[1.8] text-ink/90">
              <p>
                {texts.presentation
                  ? tr(texts.presentation, "body", locale)
                  : ""}
              </p>
            </div>
            <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-line pt-8 sm:grid-cols-3">
              {[
                [
                  "2009",
                  locale === "fr"
                    ? "Agrégé de droit privé (CAMES)"
                    : "Agrégé in private law (CAMES)",
                ],
                [
                  "2018",
                  locale === "fr"
                    ? "Président de la Cour constitutionnelle"
                    : "President of the Constitutional Court",
                ],
                [
                  "2026",
                  locale === "fr"
                    ? "Président de l'Assemblée nationale"
                    : "President of the National Assembly",
                ],
              ].map(([y, l]) => (
                <div key={y}>
                  <dt className="font-serif text-[2.6rem] leading-none text-night">
                    {y}
                  </dt>
                  <dd className="mt-3 text-sm leading-snug text-muted">{l}</dd>
                </div>
              ))}
            </dl>
            <Link href="/parcours" className="link-arrow mt-12 text-night">
              {t("more")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Actualités ───────────────────────────────────────── */}
      {lead && (
        <section className="border-t border-line">
          <div className="shell py-24 md:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-serif text-h1 text-night">
                {t("newsTitle")}
              </h2>
              <Link href="/actualites" className="link-arrow text-night">
                {t("allNews")}{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-7">
                <NewsCard item={lead} size="lg" />
              </Reveal>
              <div className="grid content-start gap-14 lg:col-span-5">
                {rest.map((n, i) => (
                  <Reveal key={n.id} delay={0.08 * (i + 1)}>
                    <NewsCard item={n} size="sm" />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Publications ─────────────────────────────────────── */}
      {pubs.length > 0 && (
        <section className="bg-night text-ivory">
          <div className="shell grid gap-14 py-24 md:py-32 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-h1">{t("pubTitle")}</h2>
              <p className="mt-6 max-w-sm text-ivory/75">{t("pubIntro")}</p>
              <Link
                href="/publications"
                className="link-arrow mt-10 text-ivory"
              >
                {t("allPubs")}{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:col-span-8">
              {pubs.slice(0, 3).map((p) => (
                <li key={p.id}>
                  <Reveal>
                    <BookCover
                      title={tr(p, "title", locale)}
                      year={p.year}
                      cover={p.cover_url}
                      dark
                    />
                    <p className="mt-4 text-xs uppercase tracking-[0.18em] text-gold">
                      {[p.year, p.publisher].filter(Boolean).join(" · ")}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── Galerie ──────────────────────────────────────────── */}
      {gallery.length > 0 && (
        <section>
          <div className="shell py-24 md:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-serif text-h1 text-night">
                {t("galleryTitle")}
              </h2>
              <Link href="/galerie" className="link-arrow text-night">
                {t("allGallery")}{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
              {gallery.slice(0, 4).map((g, i) => (
                <Link
                  key={g.id}
                  href="/galerie"
                  className={`group relative block ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : i === 1 ? "col-span-2 aspect-[2/1]" : "aspect-square"}`}
                >
                  <Photo
                    src={g.media_url}
                    alt={tr(g, "caption", locale)}
                    label={tr(g, "caption", locale)}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-full w-full"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

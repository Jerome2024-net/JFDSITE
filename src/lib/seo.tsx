import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "./site";
import { PORTRAIT_IMAGE } from "./seed";

/** Image de partage par défaut (monogramme JFD et nom), 1200 × 630. */
export const DEFAULT_SHARE_IMAGE = "/images/og-jfd.png";

/** Chemin public d'une page selon la langue (le français n'a pas de préfixe). */
export function localizedPath(locale: string, path: string) {
  const clean = path === "/" ? "" : path;
  return locale === routing.defaultLocale ? clean || "/" : `/${locale}${clean}`;
}

export function pageMetadata({ locale, path, title, description, image, type = "website" }: {
  locale: string;
  path: string;
  title?: string;
  description: string;
  image?: string | null;
  type?: "website" | "article" | "profile";
}): Metadata {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, localizedPath(l, path)]));
  const url = localizedPath(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: { ...languages, "x-default": localizedPath(routing.defaultLocale, path) } },
    openGraph: {
      type,
      url,
      title: title ?? "Joseph Djogbénou",
      description,
      siteName: "Joseph Djogbénou",
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      images: [image ? { url: image } : { url: DEFAULT_SHARE_IMAGE, width: 1200, height: 630, alt: "Joseph Fifamin DJOGBENOU" }],
    },
    twitter: { card: "summary_large_image", title: title ?? "Joseph Djogbénou", description, images: [image ?? DEFAULT_SHARE_IMAGE] },
  };
}

export function personJsonLd(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Joseph Fifamin Djogbénou",
    alternateName: ["Joseph Djogbénou", "Joseph Fifamè Djogbénou"],
    birthDate: "1969-03-20",
    birthPlace: { "@type": "Place", name: "Abomey, Bénin" },
    nationality: { "@type": "Country", name: "Bénin" },
    jobTitle: locale === "fr" ? "Président de l'Assemblée nationale du Bénin" : "President of the National Assembly of Benin",
    alumniOf: { "@type": "CollegeOrUniversity", name: "Université d'Abomey-Calavi" },
    award: locale === "fr" ? "Grand-Croix de l'Ordre national du Bénin (2026)" : "Grand Cross of the National Order of Benin (2026)",
    url: `${SITE_URL}${localizedPath(locale, "/")}`,
    image: `${SITE_URL}${PORTRAIT_IMAGE.src}`,
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

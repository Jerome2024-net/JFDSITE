import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { cormorant, inter } from "@/lib/fonts";
import { IS_OFFICIAL, SITE_URL } from "@/lib/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: `%s · ${t("siteName")}` },
    description: t("description"),
    applicationName: t("siteName"),
    authors: [{ name: "Joseph Djogbénou" }],
    robots: IS_OFFICIAL ? undefined : { index: false, follow: false },
    formatDetection: { telephone: false },
  };
}

const MOTION_BOOT = `document.documentElement.classList.add("js");setTimeout(function(){if(!window.__jdMotion)document.documentElement.classList.remove("js")},2500);`;

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <html lang={locale} className={`${cormorant.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Active les animations seulement si JavaScript tourne ; filet de sécurité si le script ne charge pas. */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body>
        <NextIntlClientProvider>
          {!IS_OFFICIAL && (
            <p className="bg-night px-4 py-2 text-center text-[0.75rem] tracking-[0.02em] text-ivory/85">{t("draftNotice")}</p>
          )}
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <Script src="/js/motion.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

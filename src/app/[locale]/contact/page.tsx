import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/site/ContactForm";
import { Reveal } from "@/components/site/Reveal";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return pageMetadata({ locale, path: "/contact", title: t("title"), description: t("intro") });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  return (
    <section className="shell grid gap-12 pb-20 pt-10 md:gap-16 md:pb-28 md:pt-24 lg:grid-cols-12">
      <Reveal className="lg:col-span-5">
        <h1 className="font-serif text-h1 text-night">{t("title")}</h1>
        <span className="rule-gold mt-6 md:mt-8" aria-hidden="true" />
        <p className="mt-6 max-w-[42ch] text-base md:mt-8 md:text-[1.05rem] leading-relaxed text-muted">{t("intro")}</p>
      </Reveal>
      <div className="lg:col-span-6 lg:col-start-7">
        <ContactForm />
      </div>
    </section>
  );
}

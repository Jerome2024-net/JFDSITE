import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getGallery, tr } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/site";
import { PageHeader } from "@/components/site/PageHeader";
import { GalleryGrid, type GalleryView } from "@/components/site/GalleryGrid";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gallery" });
  return pageMetadata({ locale, path: "/galerie", title: t("title"), description: t("intro") });
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");
  const tc = await getTranslations("common");
  const items = await getGallery();
  const view: GalleryView[] = items.map((g) => ({
    id: g.id,
    album: tr(g, "album", locale),
    caption: tr(g, "caption", locale),
    date: g.taken_on ? formatDate(g.taken_on, locale) : null,
    type: g.media_type,
    src: g.media_url,
    video: g.video_url,
    credit: g.credit,
  }));

  return (
    <>
      <PageHeader eyebrow={t("all")} title={t("title")} intro={t("intro")} />
      <section className="border-t border-line">
        <div className="shell py-12 md:py-20">
          <GalleryGrid
            items={view}
            labels={{
              all: t("all"),
              open: t("open"),
              close: t("close"),
              prev: t("prev"),
              next: t("next"),
              counter: t.raw("counter") as string,
              placeholder: tc("photoToProvide"),
              credit: tc("credit"),
            }}
          />
        </div>
      </section>
    </>
  );
}

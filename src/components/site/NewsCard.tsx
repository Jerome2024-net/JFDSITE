import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { tr } from "@/lib/content";
import { formatDate } from "@/lib/site";
import type { News } from "@/lib/types";
import { Photo } from "./Photo";

export async function NewsCard({ item, size = "md", priority }: { item: News; size?: "lg" | "md" | "sm"; priority?: boolean }) {
  const locale = await getLocale();
  const t = await getTranslations("news");
  const title = tr(item, "title", locale);
  const aspect = size === "lg" ? "aspect-[4/3]" : size === "md" ? "aspect-[3/2]" : "aspect-[16/10]";
  return (
    <article className="group relative flex flex-col">
      <Photo
        src={item.image_url}
        alt={title}
        label={title}
        credit={item.image_credit}
        priority={priority}
        sizes={size === "lg" ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"}
        className={aspect}
      />
      <div className="mt-5 flex items-center gap-3 text-xs tracking-[0.08em] text-muted">
        <time dateTime={item.published_at}>{formatDate(item.published_at, locale)}</time>
        <span className="h-px w-4 bg-gold" aria-hidden="true" />
        <span className="uppercase tracking-[0.18em] text-gold-ink">{t(`categories.${item.category}`)}</span>
      </div>
      <h3 className={`mt-3 font-serif text-night ${size === "lg" ? "text-h2" : "text-h3"}`}>
        <Link href={`/actualites/${item.slug}`} className="after:absolute after:inset-0">
          <span className="link-quiet">{title}</span>
        </Link>
      </h3>
      {size !== "sm" && <p className="mt-3 max-w-[60ch] text-[0.95rem] leading-relaxed text-muted">{tr(item, "excerpt", locale)}</p>}
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-night">
        {t("readMoreLabel")}
        <ArrowUpRight className="h-4 w-4 text-gold-ink transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </article>
  );
}

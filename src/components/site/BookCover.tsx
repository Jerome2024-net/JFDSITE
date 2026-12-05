import Image from "next/image";
import { getTranslations } from "next-intl/server";

/** Couverture réelle si disponible, sinon une couverture typographique neutre marquée « à fournir ». */
export async function BookCover({ title, year, cover, dark = false }: { title: string; year: string | null; cover: string | null; dark?: boolean }) {
  const t = await getTranslations("publications");
  if (cover) {
    return (
      <div className="book-lift relative aspect-[2/3] w-full overflow-hidden shadow-[0_1px_0_rgba(0,0,0,.06)]">
        <Image src={cover} alt={title} fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`${t("coverToProvide")} : ${title}`}
      className={`book-lift relative flex aspect-[2/3] w-full flex-col justify-between border p-5 ${dark ? "border-gold/40 bg-night-soft text-ivory" : "border-line bg-ivory-deep text-night"}`}
    >
      <span className={`h-px w-8 ${dark ? "bg-gold" : "bg-gold"}`} aria-hidden="true" />
      <span className="font-serif text-[1.15rem] leading-snug">{title}</span>
      <span className={`flex items-end justify-between text-[0.65rem] uppercase tracking-[0.18em] ${dark ? "text-gold" : "text-gold-ink"}`}>
        <span>{t("coverToProvide")}</span>
        <span>{year ?? ""}</span>
      </span>
    </div>
  );
}

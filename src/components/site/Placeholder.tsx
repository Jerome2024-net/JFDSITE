import { ImageIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

/** Emplacement clairement identifié pour une photographie authentique à fournir. */
export async function Placeholder({ label, className = "" }: { label?: string; className?: string }) {
  const t = await getTranslations("common");
  return (
    <div
      role="img"
      aria-label={`${t("photoToProvide")}${label ? ` : ${label}` : ""}`}
      className={`relative flex h-full w-full flex-col items-center justify-center gap-3 bg-ivory-deep p-6 text-center ${className}`}
      style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 14px, rgba(179,154,101,.10) 14px 15px)" }}
    >
      <ImageIcon className="h-6 w-6 text-gold-ink" strokeWidth={1.25} aria-hidden="true" />
      <span className="eyebrow">{t("photoToProvide")}</span>
      {label ? <span className="max-w-[28ch] font-serif text-lg leading-snug text-night">{label}</span> : null}
    </div>
  );
}

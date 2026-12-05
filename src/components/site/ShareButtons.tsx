"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { useTranslations } from "next-intl";

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const t = useTranslations("news");
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const tt = encodeURIComponent(title);
  const targets = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: "X", href: `https://x.com/intent/post?url=${u}&text=${tt}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${tt}%20${u}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm sm:gap-x-6">
      <span className="w-full text-xs uppercase tracking-[0.2em] text-gold-ink sm:w-auto">{t("share")}</span>
      {targets.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex min-h-10 items-center text-night">
          {s.label}
        </a>
      ))}
      <button
        type="button"
        className="inline-flex min-h-10 items-center gap-2 text-night"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2400);
          } catch {
            /* presse-papiers indisponible */
          }
        }}
      >
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? t("copied") : t("copy")}</span>
      </button>
    </div>
  );
}

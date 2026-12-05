"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_ITEMS } from "@/lib/site";
import { Monogram } from "./Monogram";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const other = locale === "fr" ? "en" : "fr";

  return (
    <header
      className={`sticky top-0 z-40 transition-[background,border-color] duration-500 ${
        // Pas de backdrop-filter quand le menu est ouvert : il ferait du header le repère du panneau fixe.
        open ? "border-b border-line bg-ivory" : scrolled ? "border-b border-line bg-ivory/95 backdrop-blur-sm" : "border-b border-transparent bg-ivory"
      }`}
    >
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-night focus:px-4 focus:py-2 focus:text-ivory">
        {t("skip")}
      </a>
      <div className="shell flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-6">
        <Link href="/" aria-label={`${t("home")} – Joseph Fifamè Djogbénou`} className="shrink-0">
          <Monogram className="h-9 w-9 sm:h-11 sm:w-11" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.88rem] tracking-[0.02em]">
            {NAV_ITEMS.slice(1).map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`link-quiet py-1 transition-colors ${isActive(item.href) ? "text-night" : "text-muted hover:text-night"}`}
                  style={isActive(item.href) ? { backgroundSize: "100% 1px" } : undefined}
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-4">
          <div className="flex items-center text-[0.72rem] font-medium tracking-[0.1em] sm:text-[0.78rem] sm:tracking-[0.12em]" role="group" aria-label={t("language")}>
            <span aria-current="true" className="text-night">{locale.toUpperCase()}</span>
            <span className="ml-3 h-3 w-px bg-gold sm:mx-2" aria-hidden="true" />
            <Link href={pathname} locale={other} hrefLang={other} className="-my-3 inline-flex h-10 min-w-10 items-center justify-center text-muted transition-colors hover:text-night sm:min-w-0" aria-label={t("switchTo")}>
              {other.toUpperCase()}
            </Link>
          </div>
          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            <span className="sr-only">{open ? t("close") : t("menu")}</span>
          </button>
        </div>
      </div>

      <div id="menu-mobile" hidden={!open} className="fixed inset-x-0 bottom-0 top-16 z-40 sm:top-20 overflow-y-auto bg-ivory lg:hidden">
        <nav aria-label="Navigation mobile" className="shell flex min-h-full flex-col justify-between pb-[max(2rem,env(safe-area-inset-bottom))] pt-4 sm:pt-8">
          <ul>
            {NAV_ITEMS.map((item, i) => (
              <li key={item.key} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-baseline justify-between py-3.5 font-serif text-[1.6rem] leading-tight text-night sm:py-4 sm:text-[2rem]"
                >
                  {t(item.key)}
                  <span className="font-sans text-xs tracking-[0.2em] text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

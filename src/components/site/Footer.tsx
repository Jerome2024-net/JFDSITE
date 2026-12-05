import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { NAV_ITEMS, SOCIAL_LINKS } from "@/lib/site";
import { Wordmark } from "./Monogram";
import { CurrentYear } from "./CurrentYear";

export async function Footer() {
  const t = await getTranslations();
  return (
    <footer className="bg-night text-ivory">
      <div className="shell grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark tone="ivory" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">{t("home.tagline")}</p>
        </div>
        <nav aria-label="Navigation secondaire" className="md:col-span-3">
          <ul className="space-y-3 text-sm">
            {NAV_ITEMS.slice(1).map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="link-quiet text-ivory/85 hover:text-ivory">
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-6 text-sm md:col-span-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">{t("footer.social")}</p>
            {SOCIAL_LINKS.length ? (
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} rel="me noopener" target="_blank" className="link-quiet text-ivory/85">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-ivory/60">{t("footer.socialPending")}</p>
            )}
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">{t("nav.contact")}</p>
            <Link href="/contact" className="link-quiet mt-3 inline-block text-ivory/85">
              {t("contact.send")}
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-4 py-6 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> Joseph Fifamè DJOGBENOU. {t("footer.rights")} <span className="block md:inline">{t("footer.photoCredit")}</span>
          </p>
          <ul className="flex gap-6">
            <li><Link href="/mentions-legales" className="link-quiet hover:text-ivory">{t("footer.legal")}</Link></li>
            <li><Link href="/confidentialite" className="link-quiet hover:text-ivory">{t("footer.privacy")}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

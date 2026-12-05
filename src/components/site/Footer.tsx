import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { NAV_ITEMS } from "@/lib/site";
import { Wordmark } from "./Monogram";
import { CurrentYear } from "./CurrentYear";

export async function Footer() {
  const t = await getTranslations();
  return (
    <footer className="bg-night text-ivory">
      <div className="shell grid gap-10 py-14 md:grid-cols-12 md:gap-12 md:py-20">
        <div className="md:col-span-5">
          <Wordmark tone="ivory" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">{t("home.tagline")}</p>
        </div>
        <nav aria-label="Navigation secondaire" className="md:col-span-3">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm md:block md:space-y-1">
            {NAV_ITEMS.slice(1).map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="link-quiet inline-block py-2 text-ivory/85 hover:text-ivory">
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm md:col-span-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">{t("nav.contact")}</p>
            <Link href="/contact" className="link-quiet mt-1 inline-block py-2 text-ivory/85">
              {t("contact.send")}
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-4 py-6 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> Joseph Fifamin DJOGBENOU. {t("footer.rights")}
          </p>
          <ul className="-my-2 flex gap-6">
            <li><Link href="/mentions-legales" className="link-quiet inline-block py-2 hover:text-ivory">{t("footer.legal")}</Link></li>
            <li><Link href="/confidentialite" className="link-quiet inline-block py-2 hover:text-ivory">{t("footer.privacy")}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

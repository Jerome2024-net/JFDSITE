import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="shell py-32">
      <p className="font-serif text-[6rem] leading-none text-gold">404</p>
      <h1 className="mt-6 font-serif text-h1 text-night">{t("title")}</h1>
      <p className="mt-4 text-muted">{t("body")}</p>
      <Link href="/" className="link-arrow mt-10 text-night">{t("home")}</Link>
    </section>
  );
}

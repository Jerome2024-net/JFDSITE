import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

const TODO_FR = "[À compléter par l'équipe avant la mise en ligne]";
const TODO_EN = "[To be completed by the team before launch]";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/mentions-legales", title: locale === "fr" ? "Mentions légales" : "Legal notice", description: locale === "fr" ? "Mentions légales du site." : "Legal notice for this website." });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const todo = fr ? TODO_FR : TODO_EN;
  return (
    <LegalPage
      title={fr ? "Mentions légales" : "Legal notice"}
      sections={[
        { h: fr ? "Éditeur du site" : "Publisher", p: [fr ? `Responsable de la publication : ${todo}` : `Publication director: ${todo}`, fr ? `Adresse de contact : ${todo}` : `Contact address: ${todo}`] },
        { h: fr ? "Hébergement" : "Hosting", p: [fr ? "Hébergeur : GitHub, Inc. (service GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis." : "Host: GitHub, Inc. (GitHub Pages service), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States."] },
        { h: fr ? "Propriété intellectuelle" : "Intellectual property", p: [fr ? "Les textes, photographies et éléments graphiques de ce site sont protégés. Toute reproduction sans autorisation préalable est interdite, sauf mention contraire." : "Texts, photographs and graphic elements on this site are protected. Any reproduction without prior authorisation is prohibited unless stated otherwise.", fr ? "Photographies : Assemblée nationale du Bénin (assemblee-nationale.bj), utilisées avec autorisation." : "Photographs: National Assembly of Benin (assemblee-nationale.bj), used with permission.", fr ? "Couvertures d'ouvrages : images publiées par le libraire LGDJ (lgdj.fr) et par OHADA.com, reproduites pour présenter les ouvrages." : "Book covers: images published by the bookseller LGDJ (lgdj.fr) and by OHADA.com, shown to present the books."] },
        { h: fr ? "Sources" : "Sources", p: [fr ? "Les informations biographiques proviennent de sources publiques citées sur chaque page. Signalez toute erreur via le formulaire de contact." : "Biographical information comes from public sources cited on each page. Please report any error through the contact form."] },
      ]}
    />
  );
}

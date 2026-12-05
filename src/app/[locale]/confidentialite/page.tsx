import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/confidentialite", title: locale === "fr" ? "Politique de confidentialité" : "Privacy policy", description: locale === "fr" ? "Traitement des données personnelles." : "How personal data is handled." });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  return (
    <LegalPage
      title={fr ? "Politique de confidentialité" : "Privacy policy"}
      sections={[
        { h: fr ? "Données collectées" : "Data collected", p: [fr ? "Le site ne collecte des données personnelles que par le formulaire de contact : nom, adresse e-mail, objet et message." : "The site only collects personal data through the contact form: name, email address, subject and message.", fr ? "Aucun compte public, aucun cookie publicitaire ni outil de suivi tiers n'est utilisé." : "There are no public accounts, advertising cookies or third-party trackers."] },
        { h: fr ? "Finalité et conservation" : "Purpose and retention", p: [fr ? "Ces données servent uniquement à répondre à votre message. Elles sont conservées le temps nécessaire au traitement de la demande, puis supprimées. [Durée exacte à préciser par l'équipe.]" : "This data is used only to reply to your message. It is kept for as long as needed to handle the request, then deleted. [Exact period to be set by the team.]"] },
        { h: fr ? "Vos droits" : "Your rights", p: [fr ? "Vous pouvez demander l'accès, la rectification ou la suppression de vos données par le formulaire de contact. Le traitement s'inscrit dans le cadre du Code du numérique du Bénin et, pour les personnes concernées, du RGPD." : "You can request access to, correction or deletion of your data through the contact form. Processing follows Benin's Digital Code and, where applicable, the GDPR."] },
        { h: fr ? "Cookies" : "Cookies", p: [fr ? "Seuls des cookies techniques sont utilisés : préférence de langue, et session pour l'espace d'administration réservé à l'équipe." : "Only technical cookies are used: language preference, and a session cookie for the team's administration area."] },
      ]}
    />
  );
}

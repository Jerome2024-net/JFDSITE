import { permanentRedirect } from "next/navigation";
import { localizedPath } from "@/lib/seo";

/** Ancienne adresse : les publications sont désormais regroupées dans l'espace « Contributions ». */
export default async function PublicationsRedirect({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  permanentRedirect(localizedPath(locale, "/contributions"));
}

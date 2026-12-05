import type { Metadata } from "next";
import { cormorant, inter } from "@/lib/fonts";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Monogram } from "@/components/site/Monogram";
import "../globals.css";

export const metadata: Metadata = {
  title: "Administration · Joseph Djogbénou",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-[#f6f5f1] text-ink">
        {isSupabaseConfigured ? (
          children
        ) : (
          <main className="mx-auto max-w-2xl px-6 py-24">
            <Monogram className="h-12 w-auto" />
            <h1 className="mt-8 font-serif text-h2 text-night">Administration non configurée</h1>
            <p className="mt-4 leading-relaxed text-muted">
              Renseignez <code>NEXT_PUBLIC_SUPABASE_URL</code> et <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, appliquez la migration
              <code> supabase/migrations</code>, puis créez un compte administrateur. Les étapes détaillées figurent dans le fichier README.md.
            </p>
          </main>
        )}
      </body>
    </html>
  );
}

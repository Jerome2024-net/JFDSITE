import { Monogram } from "@/components/site/Monogram";
import { LoginForm } from "@/components/admin/LoginForm";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  const { erreur } = await searchParams;
  return (
    <main className="flex min-h-[100dvh] items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <Monogram className="h-12 w-auto" />
        <h1 className="mt-8 font-serif text-h2 text-night">Espace d’administration</h1>
        <p className="mt-2 text-sm text-muted">Accès réservé aux personnes autorisées.</p>
        {erreur === "acces" && <p className="mt-6 text-sm text-[#9b2c2c]">Ce compte n’a pas les droits d’administration.</p>}
        <LoginForm />
      </div>
    </main>
  );
}

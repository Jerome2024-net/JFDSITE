import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { RESOURCES } from "@/lib/admin/resources";
import { signOut } from "@/app/admin/actions";
import { Monogram } from "@/components/site/Monogram";
import { AdminNav } from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, supabase } = await requireAdmin();
  const { count } = await supabase.from("messages").select("id", { count: "exact", head: true }).eq("read", false);
  const links = [
    { href: "/admin", label: "Tableau de bord" },
    ...RESOURCES.map((r) => ({ href: `/admin/${r.slug}`, label: r.label })),
    { href: "/admin/textes", label: "Textes et biographie" },
    { href: "/admin/messages", label: "Messages", badge: count ?? 0 },
  ];
  return (
    <div className="min-h-[100dvh] lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="border-b border-line bg-night text-ivory lg:sticky lg:top-0 lg:h-[100dvh] lg:border-b-0">
        <div className="flex h-full flex-col gap-6 p-5 lg:p-6">
          <Link href="/admin" className="flex items-center gap-3">
            <Monogram className="h-9 w-auto" tone="ivory" />
            <span className="font-serif text-lg leading-tight">Administration</span>
          </Link>
          <AdminNav links={links} />
          <div className="mt-auto hidden space-y-3 text-xs text-ivory/60 lg:block">
            <p className="truncate">{user.email}</p>
            <a href="/" target="_blank" rel="noopener" className="block hover:text-ivory">Voir le site ↗</a>
            <form action={signOut}>
              <button type="submit" className="hover:text-ivory">Se déconnecter</button>
            </form>
          </div>
        </div>
      </aside>
      <main className="min-w-0 px-5 py-10 md:px-10 lg:px-14">{children}</main>
    </div>
  );
}

import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { RESOURCES } from "@/lib/admin/resources";

export default async function Dashboard() {
  const { supabase } = await requireAdmin();
  const counts = await Promise.all(
    RESOURCES.map(async (r) => {
      const all = await supabase.from(r.table).select("id", { count: "exact", head: true });
      const drafts = r.hasStatus ? await supabase.from(r.table).select("id", { count: "exact", head: true }).eq("status", "draft") : { count: 0 };
      return { r, total: all.count ?? 0, drafts: drafts.count ?? 0 };
    }),
  );
  const { data: messages } = await supabase.from("messages").select("id, name, subject, created_at, read").order("created_at", { ascending: false }).limit(5);

  return (
    <div className="max-w-5xl">
      <h1 className="font-serif text-h1 text-night">Tableau de bord</h1>
      <div className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {counts.map(({ r, total, drafts }) => (
          <Link key={r.slug} href={`/admin/${r.slug}`} className="bg-[#f6f5f1] p-6 transition-colors hover:bg-ivory">
            <p className="font-serif text-[2.75rem] leading-none text-night">{total}</p>
            <p className="mt-3 text-sm font-medium">{r.label}</p>
            {drafts > 0 && <p className="mt-1 text-xs text-gold-ink">{drafts} brouillon{drafts > 1 ? "s" : ""}</p>}
          </Link>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/admin/actualites/nouveau" className="btn-primary">Nouvelle actualité</Link>
        <Link href="/admin/galerie/nouveau" className="border border-night px-5 py-3 text-sm">Ajouter une photo</Link>
      </div>
      <section className="mt-16">
        <h2 className="font-serif text-h3 text-night">Derniers messages</h2>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {(messages ?? []).length === 0 && <li className="py-6 text-sm text-muted">Aucun message pour le moment.</li>}
          {(messages ?? []).map((m) => (
            <li key={m.id} className="flex items-baseline justify-between gap-4 py-4 text-sm">
              <span className={m.read ? "text-muted" : "font-medium"}>{m.name} · {m.subject}</span>
              <time className="shrink-0 text-xs text-muted">{new Date(m.created_at).toLocaleDateString("fr-FR")}</time>
            </li>
          ))}
        </ul>
        <Link href="/admin/messages" className="link-arrow mt-6 text-sm">Tous les messages</Link>
      </section>
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";

export default async function ResourceList({ params }: { params: Promise<{ resource: string }> }) {
  const { resource: slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from(resource.table).select("*").order(resource.order.column, { ascending: resource.order.ascending });
  const rows = (data ?? []) as Record<string, unknown>[];
  const labelFor = (name: string, v: unknown) => resource.fields.find((f) => f.name === name)?.options?.find((o) => o.value === v)?.label ?? (v as string) ?? "";

  return (
    <div className="max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-serif text-h1 text-night">{resource.label}</h1>
        <Link href={`/admin/${resource.slug}/nouveau`} className="btn-primary">Ajouter {resource.singular}</Link>
      </div>
      {error && <p className="mt-6 text-sm text-[#9b2c2c]">{error.message}</p>}
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="border-b border-night text-xs uppercase tracking-[0.14em] text-muted">
            <tr>
              <th className="py-3 pr-4 font-medium">Titre</th>
              {resource.listColumns.map((c) => <th key={c.name} className="py-3 pr-4 font-medium">{c.label}</th>)}
              {resource.hasStatus && <th className="py-3 font-medium">État</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.length === 0 && (
              <tr><td colSpan={4} className="py-8 text-muted">Rien pour le moment.</td></tr>
            )}
            {rows.map((r) => (
              <tr key={String(r.id)} className="align-top">
                <td className="py-4 pr-4">
                  <Link href={`/admin/${resource.slug}/${r.id}`} className="font-medium text-night hover:underline">{String(r[resource.titleField] ?? "Sans titre")}</Link>
                </td>
                {resource.listColumns.map((c) => <td key={c.name} className="whitespace-nowrap py-4 pr-4 text-muted">{labelFor(c.name, r[c.name])}</td>)}
                {resource.hasStatus && (
                  <td className="py-4">
                    <span className={`px-2 py-0.5 text-xs ${r.status === "published" ? "bg-night text-ivory" : "bg-gold/25 text-gold-ink"}`}>
                      {r.status === "published" ? "Publié" : "Brouillon"}
                    </span>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

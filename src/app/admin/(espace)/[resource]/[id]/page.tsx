import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";
import { RecordForm } from "@/components/admin/RecordForm";

export default async function EditPage({ params, searchParams }: { params: Promise<{ resource: string; id: string }>; searchParams: Promise<{ ok?: string }> }) {
  const { resource: slug, id } = await params;
  const { ok } = await searchParams;
  const resource = getResource(slug);
  if (!resource) notFound();
  const { supabase } = await requireAdmin();
  const isNew = id === "nouveau";
  let record: Record<string, unknown> | null = null;
  if (!isNew) {
    const { data } = await supabase.from(resource.table).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    record = data;
  }
  return (
    <div className="max-w-5xl">
      <Link href={`/admin/${resource.slug}`} className="text-sm text-muted hover:text-night">← {resource.label}</Link>
      <h1 className="mt-4 font-serif text-h1 text-night">{isNew ? `Ajouter ${resource.singular}` : String(record?.[resource.titleField] ?? "Modifier")}</h1>
      <RecordForm resource={resource} record={record} id={isNew ? null : id} justCreated={ok === "1"} />
    </div>
  );
}

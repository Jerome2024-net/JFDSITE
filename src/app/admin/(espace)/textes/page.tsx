import { requireAdmin } from "@/lib/admin/auth";
import { TEXT_KEYS } from "@/lib/admin/resources";
import { TextsForm } from "@/components/admin/TextsForm";

export default async function TextsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("site_texts").select("*");
  const values = Object.fromEntries((data ?? []).map((r) => [r.key, r]));
  return (
    <div className="max-w-5xl">
      <h1 className="font-serif text-h1 text-night">Textes et biographie</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted">Présentation de la page d’accueil et textes des trois dimensions du parcours, en français et en anglais. La chronologie se gère dans la rubrique Chronologie.</p>
      <TextsForm keys={TEXT_KEYS} values={values} />
    </div>
  );
}

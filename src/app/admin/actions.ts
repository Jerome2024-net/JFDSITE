"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource, TEXT_KEYS, type Field } from "@/lib/admin/resources";
import { MEDIA_BUCKET } from "@/lib/supabase/config";
import { createSessionClient } from "@/lib/supabase/server";

export type FormState = { error?: string; ok?: string };

const ALLOWED_IMAGES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_UPLOAD = 12 * 1024 * 1024;

function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

const urlOrEmpty = z.union([z.literal(""), z.string().url().max(1000)]);

function readField(f: Field, form: FormData, row: Record<string, unknown>): string | null {
  const names = f.bilingual ? [`${f.name}_fr`, `${f.name}_en`] : [f.name];
  for (const n of names) {
    const raw = form.get(n);
    if (f.type === "checkbox") {
      row[n] = raw === "on";
      continue;
    }
    if (f.type === "image") continue; // traité à part (téléversement)
    const v = typeof raw === "string" ? raw.trim() : "";
    if (f.type === "url" && !urlOrEmpty.safeParse(v).success) return `${f.label} : lien invalide.`;
    if (f.type === "date" && v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return `${f.label} : date invalide.`;
    if (f.type === "number") {
      row[n] = v === "" ? 100 : Number.parseInt(v, 10);
      if (Number.isNaN(row[n])) return `${f.label} : nombre invalide.`;
      continue;
    }
    if (f.type === "select" && v && !f.options?.some((o) => o.value === v)) return `${f.label} : valeur non autorisée.`;
    if (v.length > 20000) return `${f.label} : texte trop long.`;
    row[n] = v === "" ? null : v;
  }
  // Seule la version française est obligatoire : l'anglaise retombe sur le français.
  const main = f.bilingual ? `${f.name}_fr` : f.name;
  if (f.required && f.type !== "slug" && (row[main] === null || row[main] === undefined || row[main] === "")) return `${f.label} : champ obligatoire.`;
  return null;
}

async function upload(supabase: Awaited<ReturnType<typeof createSessionClient>>, file: File, folder: string) {
  if (!ALLOWED_IMAGES.includes(file.type)) throw new Error("Format d'image non accepté (JPEG, PNG, WebP ou AVIF).");
  if (file.size > MAX_UPLOAD) throw new Error("Image trop lourde (12 Mo maximum).");
  const ext = file.type.split("/")[1].replace("jpeg", "jpg");
  const path = `${folder}/${new Date().toISOString().slice(0, 10)}-${randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, { contentType: file.type, cacheControl: "31536000" });
  if (error) throw new Error(`Téléversement impossible : ${error.message}`);
  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

export async function saveRecord(resourceSlug: string, id: string | null, _: FormState, form: FormData): Promise<FormState> {
  const resource = getResource(resourceSlug);
  if (!resource) return { error: "Rubrique inconnue." };
  const { supabase } = await requireAdmin();

  const row: Record<string, unknown> = {};
  for (const f of resource.fields) {
    const err = readField(f, form, row);
    if (err) return { error: err };
  }

  try {
    for (const f of resource.fields.filter((x) => x.type === "image")) {
      const file = form.get(`${f.name}__file`);
      const remove = form.get(`${f.name}__remove`) === "on";
      if (file instanceof File && file.size > 0) row[f.name] = await upload(supabase, file, resource.table);
      else if (remove) row[f.name] = null;
      else {
        const kept = String(form.get(f.name) ?? "").trim();
        row[f.name] = kept || null;
      }
    }
  } catch (e) {
    return { error: (e as Error).message };
  }

  if (resource.table === "news") {
    row.slug = slugify(String(row.slug ?? "") || String(row.title_fr ?? ""));
    if (!row.slug) return { error: "Adresse de la page invalide." };
  }
  if (resource.hasStatus) row.status = form.get("intent") === "publish" ? "published" : "draft";

  const query = id ? supabase.from(resource.table).update(row).eq("id", id).select("id").single() : supabase.from(resource.table).insert(row).select("id").single();
  const { data, error } = await query;
  if (error) {
    if (error.code === "23505") return { error: "Cette adresse de page existe déjà. Choisissez un autre slug." };
    return { error: `Enregistrement impossible : ${error.message}` };
  }

  revalidatePath("/", "layout");
  if (!id) redirect(`/admin/${resource.slug}/${data.id}?ok=1`);
  return { ok: resource.hasStatus ? (row.status === "published" ? "Publié." : "Brouillon enregistré.") : "Enregistré." };
}

export async function deleteRecord(resourceSlug: string, id: string) {
  const resource = getResource(resourceSlug);
  if (!resource) return;
  const { supabase } = await requireAdmin();
  await supabase.from(resource.table).delete().eq("id", id);
  revalidatePath("/", "layout");
  redirect(`/admin/${resource.slug}`);
}

export async function saveTexts(_: FormState, form: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const rows = TEXT_KEYS.map(({ key }) => ({
    key,
    body_fr: String(form.get(`${key}_fr`) ?? "").trim().slice(0, 20000),
    body_en: String(form.get(`${key}_en`) ?? "").trim().slice(0, 20000) || null,
  }));
  const { error } = await supabase.from("site_texts").upsert(rows, { onConflict: "key" });
  if (error) return { error: `Enregistrement impossible : ${error.message}` };
  revalidatePath("/", "layout");
  return { ok: "Textes enregistrés." };
}

export async function setMessageRead(id: string, read: boolean) {
  const { supabase } = await requireAdmin();
  await supabase.from("messages").update({ read }).eq("id", id);
  revalidatePath("/admin/messages");
}

export async function deleteMessage(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("messages").delete().eq("id", id);
  revalidatePath("/admin/messages");
}

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const creds = z.object({ email: z.string().email(), password: z.string().min(8) }).safeParse({ email: form.get("email"), password: form.get("password") });
  if (!creds.success) return { error: "Identifiants invalides." };
  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword(creds.data);
  if (error) return { error: "Identifiants invalides." };
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return { error: "Ce compte n'est pas autorisé à administrer le site." };
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/admin/connexion");
}

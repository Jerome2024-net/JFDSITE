"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { deleteRecord, saveRecord, type FormState } from "@/app/admin/actions";
import type { Field, Resource } from "@/lib/admin/resources";

const label = "text-xs font-medium uppercase tracking-[0.16em] text-muted";
const input = "mt-2 w-full border border-[#cfc8b8] bg-white px-3 py-2.5 text-[0.95rem] focus:border-night focus:outline-none";

function Control({ f, name, value, lang }: { f: Field; name: string; value: unknown; lang?: "fr" | "en" }) {
  const v = value === null || value === undefined ? "" : String(value);
  const common = { id: name, name, defaultValue: v, required: f.required && lang !== "en" && f.type !== "slug", lang };
  switch (f.type) {
    case "textarea":
      return <textarea {...common} rows={4} className={input} />;
    case "richtext":
      return <textarea {...common} rows={14} className={`${input} font-serif text-[1.05rem] leading-relaxed`} />;
    case "select":
      return (
        <select {...common} className={input}>
          {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
    case "date":
      return <input {...common} type="date" className={input} />;
    case "number":
      return <input {...common} type="number" inputMode="numeric" className={input} />;
    case "url":
      return <input {...common} type="url" placeholder="https://" className={input} />;
    default:
      return <input {...common} type="text" className={input} />;
  }
}

function ImageField({ f, value }: { f: Field; value: unknown }) {
  const [preview, setPreview] = useState<string | null>((value as string) || null);
  return (
    <div>
      <span className={label}>{f.label}</span>
      <div className="mt-2 flex flex-wrap items-start gap-5">
        <div className="relative h-36 w-28 shrink-0 overflow-hidden border border-[#cfc8b8] bg-white">
          {preview ? <Image src={preview} alt="" fill sizes="112px" className="object-cover" unoptimized /> : <span className="flex h-full items-center justify-center p-2 text-center text-[0.7rem] text-muted">Aucune image</span>}
        </div>
        <div className="space-y-3 text-sm">
          <input type="hidden" name={f.name} defaultValue={(value as string) ?? ""} />
          <input
            type="file"
            name={`${f.name}__file`}
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setPreview(URL.createObjectURL(file));
            }}
            className="block text-sm file:mr-3 file:border-0 file:bg-night file:px-3 file:py-2 file:text-ivory"
          />
          {value ? (
            <label className="flex items-center gap-2">
              <input type="checkbox" name={`${f.name}__remove`} /> Retirer l’image
            </label>
          ) : null}
          {f.help && <p className="max-w-xs text-xs text-muted">{f.help}</p>}
        </div>
      </div>
    </div>
  );
}

export function RecordForm({ resource, record, id, justCreated }: { resource: Resource; record: Record<string, unknown> | null; id: string | null; justCreated: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveRecord.bind(null, resource.slug, id), justCreated ? { ok: "Enregistré." } : {});
  const [confirmDelete, setConfirmDelete] = useState(false);
  const status = record?.status as string | undefined;

  return (
    <form action={action} className="mt-10 space-y-10">
      {resource.hasStatus && (
        <p className="text-sm">
          État :{" "}
          <span className={`px-2 py-0.5 text-xs ${status === "published" ? "bg-night text-ivory" : "bg-gold/25 text-gold-ink"}`}>{status === "published" ? "Publié" : "Brouillon"}</span>
        </p>
      )}
      <div className="grid gap-8 md:grid-cols-2">
        {resource.fields.map((f) => {
          if (f.type === "image") return <div key={f.name} className="md:col-span-2"><ImageField f={f} value={record?.[f.name]} /></div>;
          if (f.type === "checkbox")
            return (
              <label key={f.name} className="flex items-center gap-3 text-sm md:col-span-2">
                <input type="checkbox" name={f.name} defaultChecked={Boolean(record?.[f.name])} className="h-4 w-4 accent-[#101d30]" /> {f.label}
              </label>
            );
          if (f.bilingual)
            return (
              <fieldset key={f.name} className="md:col-span-2">
                <legend className={label}>{f.label}{f.required && <span className="text-gold-ink"> *</span>}</legend>
                <div className="grid gap-4 md:grid-cols-2">
                  {(["fr", "en"] as const).map((l) => (
                    <div key={l}>
                      <label htmlFor={`${f.name}_${l}`} className="mt-3 block text-[0.7rem] font-semibold tracking-[0.14em] text-gold-ink">{l === "fr" ? "FRANÇAIS" : "ENGLISH (facultatif)"}</label>
                      <Control f={f} name={`${f.name}_${l}`} value={record?.[`${f.name}_${l}`]} lang={l} />
                    </div>
                  ))}
                </div>
                {f.help && <p className="mt-2 text-xs text-muted">{f.help}</p>}
              </fieldset>
            );
          return (
            <div key={f.name} className={f.wide ? "md:col-span-2" : ""}>
              <label htmlFor={f.name} className={label}>{f.label}{f.required && f.type !== "slug" && <span className="text-gold-ink"> *</span>}</label>
              <Control f={f} name={f.name} value={record?.[f.name] ?? (f.type === "date" && !record ? new Date().toISOString().slice(0, 10) : undefined)} />
              {f.help && <p className="mt-2 text-xs text-muted">{f.help}</p>}
            </div>
          );
        })}
      </div>

      <div role="status" aria-live="polite" className="min-h-6 text-sm">
        {state.error && <p className="text-[#9b2c2c]">{state.error}</p>}
        {state.ok && <p className="text-[#2f6b45]">{state.ok}</p>}
      </div>

      <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center gap-3 border-t border-line bg-[#f6f5f1]/95 px-5 py-4 backdrop-blur md:-mx-10 md:px-10">
        {resource.hasStatus ? (
          <>
            <button type="submit" name="intent" value="draft" disabled={pending} className="border border-night px-5 py-3 text-sm disabled:opacity-60">Enregistrer le brouillon</button>
            <button type="submit" name="intent" value="publish" disabled={pending} className="btn-primary disabled:opacity-60">{status === "published" ? "Mettre à jour" : "Publier"}</button>
          </>
        ) : (
          <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">Enregistrer</button>
        )}
        {pending && <span className="text-sm text-muted">Enregistrement…</span>}
        {id && (
          <span className="ml-auto flex items-center gap-3 text-sm">
            {confirmDelete ? (
              <>
                <span>Supprimer définitivement ?</span>
                <button type="button" onClick={() => deleteRecord(resource.slug, id)} className="bg-[#9b2c2c] px-3 py-2 text-ivory">Oui, supprimer</button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="px-3 py-2">Annuler</button>
              </>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)} className="text-[#9b2c2c] hover:underline">Supprimer</button>
            )}
          </span>
        )}
      </div>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { saveTexts, type FormState } from "@/app/admin/actions";

type Row = { body_fr: string; body_en: string | null };

export function TextsForm({ keys, values }: { keys: { key: string; label: string }[]; values: Record<string, Row> }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveTexts, {});
  return (
    <form action={action} className="mt-10 space-y-12">
      {keys.map(({ key, label }) => (
        <fieldset key={key}>
          <legend className="font-serif text-h3 text-night">{label}</legend>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {(["fr", "en"] as const).map((l) => (
              <div key={l}>
                <label htmlFor={`${key}_${l}`} className="text-[0.7rem] font-semibold tracking-[0.14em] text-gold-ink">{l === "fr" ? "FRANÇAIS" : "ENGLISH"}</label>
                <textarea id={`${key}_${l}`} name={`${key}_${l}`} lang={l} rows={7} defaultValue={(l === "fr" ? values[key]?.body_fr : values[key]?.body_en) ?? ""} className="mt-2 w-full border border-[#cfc8b8] bg-white px-3 py-2.5 font-serif text-[1.05rem] leading-relaxed focus:border-night focus:outline-none" />
              </div>
            ))}
          </div>
        </fieldset>
      ))}
      <div role="status" aria-live="polite" className="text-sm">
        {state.error && <p className="text-[#9b2c2c]">{state.error}</p>}
        {state.ok && <p className="text-[#2f6b45]">{state.ok}</p>}
      </div>
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">{pending ? "Enregistrement…" : "Enregistrer les textes"}</button>
    </form>
  );
}

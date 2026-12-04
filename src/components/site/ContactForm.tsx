"use client";

import { useActionState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { sendContact, type ContactState } from "@/app/[locale]/contact/actions";

const FIELDS = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "subject", type: "text", autoComplete: "off" },
] as const;

export function ContactForm() {
  const t = useTranslations("contact");
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const startedRef = useRef<HTMLInputElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const firstSeen = useRef(0);
  // React réinitialise le formulaire après chaque envoi : on remet l'horodatage d'affichage.
  useEffect(() => {
    if (!firstSeen.current) firstSeen.current = Date.now();
    if (startedRef.current) startedRef.current.value = String(firstSeen.current);
  }, [state]);
  useEffect(() => {
    if (state.status !== "idle") status.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={status} tabIndex={-1} role="status" className="border-t border-gold pt-10 outline-none">
        <Check className="h-8 w-8 text-gold-ink" strokeWidth={1.25} aria-hidden="true" />
        <p className="mt-6 max-w-[40ch] font-serif text-h3 text-night">{t("success")}</p>
      </div>
    );
  }

  const err = (k: string) => state.fields?.[k as keyof NonNullable<ContactState["fields"]>];

  return (
    <form action={action} noValidate className="space-y-10">
      <input ref={startedRef} type="hidden" name="started" defaultValue="0" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {FIELDS.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
            {t(f.name)} <span aria-hidden="true" className="text-gold-ink">*</span>
          </label>
          <input
            id={f.name}
            name={f.name}
            type={f.type}
            required
            autoComplete={f.autoComplete}
            aria-invalid={Boolean(err(f.name))}
            aria-describedby={err(f.name) ? `${f.name}-err` : undefined}
            className="field"
          />
          {err(f.name) && <p id={`${f.name}-err`} className="mt-2 text-sm text-[#9b2c2c]">{t(err(f.name)!)}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
          {t("message")} <span aria-hidden="true" className="text-gold-ink">*</span>
        </label>
        <textarea id="message" name="message" rows={6} required aria-invalid={Boolean(err("message"))} aria-describedby={err("message") ? "message-err" : undefined} className="field resize-y" />
        {err("message") && <p id="message-err" className="mt-2 text-sm text-[#9b2c2c]">{t(err("message")!)}</p>}
      </div>

      <div ref={status} tabIndex={-1} role="alert" className="outline-none">
        {state.status === "error" && !state.fields && <p className="text-sm text-[#9b2c2c]">{t("error")}</p>}
        {state.status === "rate" && <p className="text-sm text-[#9b2c2c]">{t("rate")}</p>}
      </div>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
          {pending ? t("sending") : t("send")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <Link href="/confidentialite" className="link-quiet max-w-sm text-xs leading-relaxed text-muted">
          {t("privacy")}
        </Link>
      </div>
    </form>
  );
}

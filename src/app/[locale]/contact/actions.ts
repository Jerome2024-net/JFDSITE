"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/server";

export type ContactState = { status: "idle" | "success" | "error" | "rate"; fields?: Partial<Record<"name" | "email" | "subject" | "message", string>> };

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(10).max(5000),
});

// Limitation simple en mémoire (par instance). Pour plusieurs instances, la
// contrainte côté base (voir migration) limite aussi les envois par adresse.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX = 5;

function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX;
}

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  // Pot de miel : champ invisible que seuls les robots remplissent.
  if (String(form.get("website") ?? "") !== "") return { status: "success" };
  const parsed = schema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    subject: form.get("subject"),
    message: form.get("message"),
  });
  if (!parsed.success) {
    const fields: ContactState["fields"] = {};
    for (const issue of parsed.error.issues) {
      const k = issue.path[0] as keyof NonNullable<ContactState["fields"]>;
      fields[k] = k === "email" ? "invalidEmail" : "required";
    }
    return { status: "error", fields };
  }

  // Délai minimal entre l'affichage et l'envoi : un humain met plus de 2,5 s à remplir le formulaire.
  const started = Number(form.get("started") ?? 0);
  if (!started || Date.now() - started < 2500) return { status: "error" };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (limited(ip) || limited(parsed.data.email.toLowerCase())) return { status: "rate" };

  if (!isSupabaseConfigured) {
    console.info("[contact] Supabase non configuré, message non enregistré :", parsed.data.subject);
    return { status: "success" };
  }

  const { error } = await createPublicClient().from("messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject,
    body: parsed.data.message,
  });
  if (error) {
    console.error("[contact]", error);
    return { status: "error" };
  }
  return { status: "success" };
}

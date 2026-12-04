import { requireAdmin } from "@/lib/admin/auth";
import { deleteMessage, setMessageRead } from "@/app/admin/actions";
import type { Message } from "@/lib/types";

export default async function MessagesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("messages").select("*").order("created_at", { ascending: false }).limit(200);
  const messages = (data ?? []) as Message[];
  return (
    <div className="max-w-4xl">
      <h1 className="font-serif text-h1 text-night">Messages</h1>
      <p className="mt-3 text-sm text-muted">Messages reçus par le formulaire de contact. Ils ne sont visibles que par les administrateurs.</p>
      <ul className="mt-10 space-y-4">
        {messages.length === 0 && <li className="text-sm text-muted">Aucun message.</li>}
        {messages.map((m) => (
          <li key={m.id} className={`border-l-2 bg-white p-6 ${m.read ? "border-line" : "border-gold"}`}>
            <details open={!m.read}>
              <summary className="flex cursor-pointer list-none flex-wrap items-baseline justify-between gap-3">
                <span className={m.read ? "" : "font-semibold"}>{m.subject}</span>
                <time className="text-xs text-muted">{new Date(m.created_at).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Africa/Porto-Novo" })}</time>
              </summary>
              <p className="mt-2 text-sm text-muted">
                {m.name} · <a href={`mailto:${m.email}`} className="underline">{m.email}</a>
              </p>
              <p className="mt-4 whitespace-pre-line text-[0.95rem] leading-relaxed">{m.body}</p>
              <div className="mt-5 flex gap-4 text-sm">
                <form action={setMessageRead.bind(null, m.id, !m.read)}>
                  <button type="submit" className="underline">{m.read ? "Marquer comme non lu" : "Marquer comme lu"}</button>
                </form>
                <form action={deleteMessage.bind(null, m.id)}>
                  <button type="submit" className="text-[#9b2c2c] underline">Supprimer</button>
                </form>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";

import { useActionState } from "react";
import { signIn, type FormState } from "@/app/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, {});
  return (
    <form action={action} className="mt-10 space-y-8">
      <div>
        <label htmlFor="email" className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Adresse e-mail</label>
        <input id="email" name="email" type="email" autoComplete="username" required className="field" />
      </div>
      <div>
        <label htmlFor="password" className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Mot de passe</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required minLength={8} className="field" />
      </div>
      {state.error && <p role="alert" className="text-sm text-[#9b2c2c]">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn-primary w-full justify-center disabled:opacity-60">
        {pending ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}

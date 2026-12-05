import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localePrefix: "as-needed",
  // La langue se choisit uniquement avec le sélecteur FR / EN : pas de redirection automatique.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

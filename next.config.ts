import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

const nextConfig: NextConfig = {
  // Contenu servi par Supabase et revalidé périodiquement : on reste sur le modèle
  // de rendu classique (ISR) plutôt que sur Cache Components.
  cacheComponents: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Photographies officielles publiées par l'Assemblée nationale du Bénin (utilisation autorisée).
      { protocol: "https", hostname: "assemblee-nationale.bj", pathname: "/wp-content/uploads/**" },
      // Couvertures d'ouvrages publiées par le libraire LGDJ et par OHADA.com.
      { protocol: "https", hostname: "www.lgdj.fr", pathname: "/**" },
      { protocol: "https", hostname: "www.ohada.com", pathname: "/uploads/actualite/**" },
      // Page de titre du rapport AfriMAP (2010), publiée sur Yumpu.
      { protocol: "https", hostname: "www.yumpu.com", pathname: "/fr/image/facebook/**" },
      ...(supabaseHost ? [{ protocol: "https" as const, hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }] : []),
    ],
  },
  experimental: {
    serverActions: { bodySizeLimit: "12mb" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);

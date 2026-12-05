import createMiddleware from "next-intl/middleware";
import { type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { updateSession } from "./lib/supabase/proxy";

const intl = createMiddleware(routing);

export default async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin")) {
    return updateSession(request);
  }
  return intl(request);
}

export const config = {
  // Tout sauf les fichiers statiques, l'API, les fichiers générés et les métadonnées.
  matcher: ["/((?!api|_next|_vercel|icon|apple-icon|opengraph-image|sitemap.xml|robots.txt|.*\\..*).*)"],
};

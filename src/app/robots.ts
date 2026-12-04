import type { MetadataRoute } from "next";
import { IS_OFFICIAL, SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Tant que le site n'est pas validé, il n'est pas indexé.
  if (!IS_OFFICIAL) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

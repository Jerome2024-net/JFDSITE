// Génère supabase/seed.sql à partir de src/lib/seed.ts (données sourcées de démarrage).
// Usage : npm run seed:sql
import { writeFileSync } from "node:fs";
import { seedGallery, seedNews, seedPublications, seedTexts, seedTimeline } from "../src/lib/seed.ts";

const q = (v: unknown) => (v === null || v === undefined ? "null" : typeof v === "number" || typeof v === "boolean" ? String(v) : `'${String(v).replace(/'/g, "''")}'`);

function insert(table: string, rows: Record<string, unknown>[], omit: string[] = ["id"]) {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]).filter((c) => !omit.includes(c));
  const values = rows.map((r) => `  (${cols.map((c) => q(r[c])).join(", ")})`).join(",\n");
  return `insert into public.${table} (${cols.join(", ")}) values\n${values};\n\n`;
}

const sql =
  "-- Données de démarrage sourcées (voir source_url). À relire avant publication.\n\n" +
  insert("site_texts", seedTexts, []) +
  insert("timeline_events", seedTimeline) +
  insert("news", seedNews) +
  insert("publications", seedPublications) +
  insert("gallery_items", seedGallery);

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql);
console.log("supabase/seed.sql écrit.");

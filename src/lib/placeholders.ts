import { site } from "@/content/site";

export type PlaceholderRow = { field: string; preview: string };

/** Walk the content tree and list every object flagged `placeholder: true`. */
export function collectPlaceholders(node: unknown = site, path = "site"): PlaceholderRow[] {
  if (!node || typeof node !== "object") return [];
  const rows: PlaceholderRow[] = [];
  const obj = node as Record<string, unknown>;
  if (obj.placeholder === true) {
    const preview =
      (obj.headline as string) ??
      (obj.question as string) ??
      (obj.label as string) ??
      (obj.title as string) ??
      (obj.note as string) ??
      (Array.isArray(obj.items) ? (obj.items as string[]).join(" · ") : "") ??
      "";
    rows.push({ field: path, preview: String(preview).slice(0, 70) });
  }
  for (const [key, value] of Object.entries(obj)) {
    if (key === "placeholder") continue;
    rows.push(...collectPlaceholders(value, Array.isArray(obj) ? `${path}[${key}]` : `${path}.${key}`));
  }
  return rows;
}

let reported = false;

/** Prints the remaining placeholders once, during `next build` only (CLAUDE.md §6). */
export function reportPlaceholdersAtBuild() {
  if (reported || process.env.NEXT_PHASE !== "phase-production-build") return;
  reported = true;
  const rows = collectPlaceholders();
  if (rows.length === 0) return;
  console.log(`\n⚠ School of MTH: ${rows.length} placeholder field(s) still need real content (src/content/site.ts):`);
  console.table(rows);
}

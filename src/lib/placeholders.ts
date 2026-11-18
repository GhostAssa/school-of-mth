import { site } from "@/content/site";

export type PlaceholderRow = { field: string; preview: string };

const PREVIEW_KEYS = ["question", "quote", "title", "text", "lead", "value", "count", "note", "src"] as const;

/** Walk the content tree and list every object flagged `placeholder: true`. */
export function collectPlaceholders(node: unknown = site, path = "site"): PlaceholderRow[] {
  if (!node || typeof node !== "object") return [];
  const rows: PlaceholderRow[] = [];
  const obj = node as Record<string, unknown>;
  if (obj.placeholder === true) {
    const key = PREVIEW_KEYS.find((k) => typeof obj[k] === "string");
    let preview = key ? String(obj[key]) : "";
    if (!preview && Array.isArray(obj.list)) {
      preview = obj.list.map((x) => (typeof x === "string" ? x : (x as { title?: string }).title)).join(" · ");
    }
    if (!preview && typeof obj.label === "string") preview = obj.label;
    if (!preview && typeof obj.allowed === "boolean") preview = `single course allowed: ${obj.allowed}`;
    rows.push({ field: path, preview: preview.slice(0, 70) });
  }
  for (const [key, value] of Object.entries(obj)) {
    if (key === "placeholder") continue;
    rows.push(...collectPlaceholders(value, Array.isArray(obj) ? `${path}[${key}]` : `${path}.${key}`));
  }
  return rows;
}

let reported = false;

/** Prints the remaining placeholders once, during `next build` only (CLAUDE.md §5). */
export function reportPlaceholdersAtBuild() {
  if (reported || process.env.NEXT_PHASE !== "phase-production-build") return;
  reported = true;
  const rows = collectPlaceholders();
  if (rows.length === 0) return;
  console.log(
    `\n⚠ School of MTH: ${rows.length} placeholder field(s) still need RichProff's real content (src/content/site.ts):`,
  );
  console.table(rows);
}

// Shared helpers for the asset scripts (IMAGERY.md). Build-time only — never imported by Next.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const INPUT = join(ROOT, "assets-input");
export const PUBLIC = join(ROOT, "public");
export const MANIFEST = join(ROOT, "src", "content", "generated-assets.json");

/** DESIGN.md §1 tokens used by the scripts. */
export const TOKENS = {
  white: "#FFFFFF",
  line: "#E3E6EC",
  ink: "#0E0F12",
  grey: "#5F6675",
  blue: "#1F5FE0",
  navy: "#0A1F5C",
  sky: "#7FB8FF",
};

export function ensureDir(path) {
  mkdirSync(path, { recursive: true });
  return path;
}

/** First existing input file among the given names (case-insensitive extensions). */
export function findInput(...names) {
  for (const name of names) {
    for (const ext of ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"]) {
      const p = join(INPUT, `${name}.${ext}`);
      if (existsSync(p)) return p;
    }
  }
  return null;
}

export function writeManifest(manifest) {
  writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
}

export const log = (scope, msg) => console.log(`[${scope}] ${msg}`);

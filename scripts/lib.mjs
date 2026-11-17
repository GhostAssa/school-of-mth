// Shared helpers for the asset scripts (IMAGERY.md). Build-time only — never imported by Next.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const INPUT = join(ROOT, "assets-input");
export const PUBLIC = join(ROOT, "public");
export const MANIFEST = join(ROOT, "src", "content", "generated-assets.json");

export const TOKENS = {
  ink: "#05070D",
  ink2: "#0B1020",
  ink3: "#121A33",
  blue: "#2F7BFF",
  blueBright: "#5C9BFF",
  blueSoft: "#A9C8FF",
  paper: "#F4F6FB",
  paper2: "#E6EBF5",
  grey: "#8A94AD",
  greyDark: "#4A5470",
  black: "#0A0A0A",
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

export function updateManifest(patch) {
  let current = {};
  if (existsSync(MANIFEST)) current = JSON.parse(readFileSync(MANIFEST, "utf8"));
  const next = { ...current, ...patch };
  writeFileSync(MANIFEST, JSON.stringify(next, null, 2) + "\n");
}

export const log = (scope, msg) => console.log(`[${scope}] ${msg}`);

/** Deterministic PRNG so re-running the pipeline gives identical output. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const escapeXml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

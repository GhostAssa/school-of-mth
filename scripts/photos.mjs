// IMAGERY.md §0 — process RichProff's raw photos from assets-input/.
//   tutor.jpg   → public/photos/tutor.{avif,webp,jpg} (4:5, 1200×1500) + public/brand/avatar.png (112px circle)
//   class-N.jpg → public/photos/class-N.{avif,webp,jpg} (16:10 @1600w for 1–2, 4:3 @800w for the rest)
// Natural colour with lifted shadows and a subtle cool white balance; EXIF stripped; each file < 220 kB.
// Missing files are recorded in src/content/generated-assets.json so the site renders its placeholders.
import sharp from "sharp";
import { statSync } from "node:fs";
import { join } from "node:path";
import { PUBLIC, ensureDir, findInput, log, writeManifest } from "./lib.mjs";

const PHOTOS = ensureDir(join(PUBLIC, "photos"));
const BRAND = ensureDir(join(PUBLIC, "brand"));
const MAX_BYTES = 220 * 1024;

/** Cool, slightly lifted, natural (no duotone, no heavy filters). */
const treat = (img) =>
  img
    .rotate() // honour EXIF orientation before it is stripped
    .modulate({ saturation: 0.95, brightness: 1.02 })
    .linear(0.96, 8) // lift the shadows a touch
    .tint({ r: 246, g: 249, b: 255 });

/** Write AVIF/WebP/JPG, stepping quality down until each is under 220 kB. */
async function writeSet(pipeline, base) {
  for (const [ext, encode] of [
    ["avif", (p, q) => p.avif({ quality: q - 22, effort: 5 })],
    ["webp", (p, q) => p.webp({ quality: q })],
    ["jpg", (p, q) => p.jpeg({ quality: q, mozjpeg: true })],
  ]) {
    const out = `${base}.${ext}`;
    for (let q = 82; q >= 40; q -= 6) {
      await encode(pipeline.clone(), q).toFile(out);
      if (statSync(out).size <= MAX_BYTES) break;
    }
  }
}

async function main() {
  const manifest = { tutor: {}, classes: [] };

  const tutor = findInput("tutor");
  if (tutor) {
    const base = treat(sharp(tutor)).resize(1200, 1500, { fit: "cover", position: sharp.strategy.attention });
    await writeSet(base, join(PHOTOS, "tutor"));
    const circle = Buffer.from('<svg width="112" height="112"><circle cx="56" cy="56" r="56"/></svg>');
    await treat(sharp(tutor))
      .resize(112, 112, { fit: "cover", position: sharp.strategy.attention })
      .composite([{ input: circle, blend: "dest-in" }])
      .png()
      .toFile(join(BRAND, "avatar.png"));
    log("photos", "tutor.jpg → photos/tutor.*, brand/avatar.png");
  } else {
    manifest.tutor = { placeholder: true, note: "assets-input/tutor.jpg missing: RP placeholder" };
    log("photos", "tutor.jpg missing → placeholder (see DECISIONS.md)");
  }

  for (let n = 1; n <= 8; n++) {
    const input = findInput(`class-${n}`);
    if (!input) {
      manifest.classes.push({ placeholder: true, note: `assets-input/class-${n}.jpg missing` });
      continue;
    }
    const [w, h] = n <= 2 ? [1600, 1000] : [800, 600];
    await writeSet(treat(sharp(input)).resize(w, h, { fit: "cover", position: sharp.strategy.attention }), join(PHOTOS, `class-${n}`));
    manifest.classes.push({});
    log("photos", `class-${n} → photos/class-${n}.* (${w}×${h})`);
  }

  writeManifest(manifest);
  const missing = manifest.classes.filter((c) => c.placeholder).length;
  log("photos", `done. ${missing}/8 class photos still placeholders.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

// IMAGERY.md §0 — process RichProff's raw photos from assets-input/.
//   tutor.jpg   → public/photos/tutor.{avif,webp,jpg} (4:5, 1200×1500) + public/brand/avatar.png (112px circle)
//   class-N.jpg → public/photos/class-N.{avif,webp,jpg} (16:10 @1600w for 1–2, 4:3 @800w for the rest)
//   band.jpg    → public/photos/band.* (21:9 @2000w, the wide photo under the intro)
//   class-1     → public/photos/provocation.* (greyscale, pre-blurred, for the dark section at 20%)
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
    // Lift the shadows a touch and cool the white balance slightly. (sharp's tint() replaces the
    // chroma, which turns photos near-greyscale, so a per-channel linear shift is used instead.)
    .linear([0.95, 0.96, 0.98], [6, 8, 12]);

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
  const manifest = { tutor: {}, classes: [], band: {}, provocation: {} };

  const tutor = findInput("tutor");
  if (tutor) {
    const base = treat(sharp(tutor)).resize(1200, 1500, { fit: "cover", position: "north" });
    await writeSet(base, join(PHOTOS, "tutor"));
    const circle = Buffer.from('<svg width="112" height="112"><circle cx="56" cy="56" r="56"/></svg>');
    // Head-and-shoulders square for the small avatar, so the face reads at 56px.
    const meta = await sharp(tutor).metadata();
    const side = Math.round(meta.width * 0.5);
    await treat(sharp(tutor))
      .extract({ left: Math.round(meta.width * 0.23), top: Math.round(meta.height * 0.12), width: side, height: side })
      .resize(112, 112)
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

  const band = findInput("band");
  if (band) {
    await writeSet(treat(sharp(band)).resize(2000, 857, { fit: "cover", position: sharp.strategy.attention }), join(PHOTOS, "band"));
    log("photos", "band → photos/band.* (2000×857)");
  } else manifest.band = { placeholder: true, note: "assets-input/band.jpg missing" };

  // IMAGERY.md §3: class-1 as the provocation background (greyscale, blurred 12px at display size).
  const bg = findInput("class-1");
  if (bg) {
    await writeSet(sharp(bg).rotate().resize(1600, 900, { fit: "cover" }).greyscale().blur(10), join(PHOTOS, "provocation"));
    log("photos", "class-1 → photos/provocation.* (greyscale, blurred)");
  } else manifest.provocation = { placeholder: true, note: "assets-input/class-1.jpg missing" };

  // RichProff mid-calculation at the whiteboard (whole figure), for the Contact section.
  const board = findInput("flyer-board");
  if (board) {
    await writeSet(treat(sharp(board)).resize(1000, 1000, { fit: "cover" }), join(PHOTOS, "board"));
    log("photos", "flyer-board → photos/board.* (1000×1000)");
  }

  // Flyer crops at full 1080px width, cut from the originals (the site's card sizes are too small).
  const PROMO = [
    ["promo-portrait", "tutor", 1080, 1240, "north"],
    ["promo-board", "flyer-board", 1080, 1000, "centre"],
    ["promo-theatre", "class-1", 1080, 760, "attention"],
  ];
  for (const [name, from, w, h, position] of PROMO) {
    const input = findInput(from);
    if (!input) continue;
    const pos = position === "attention" ? sharp.strategy.attention : position;
    await treat(sharp(input))
      .resize(w, h, { fit: "cover", position: pos })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(join(PHOTOS, `${name}.jpg`));
    log("photos", `${from} → photos/${name}.jpg (${w}×${h}, flyers)`);
  }

  writeManifest(manifest);
  const missing = manifest.classes.filter((c) => c.placeholder).length;
  log("photos", `done. ${missing}/8 class photos still placeholders.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

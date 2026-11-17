// IMAGERY.md §2.1 — hero portrait preprocessing.
// assets-input/portrait.jpg → cutout.png, depth.png, points.bin, static.png, brand/avatar.png
// Missing portrait → a generated, faceless head-and-shoulders bust runs through the same pipeline.
import sharp from "sharp";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { PUBLIC, TOKENS, ensureDir, findInput, log, mulberry32, updateManifest } from "./lib.mjs";

const OUT = ensureDir(join(PUBLIC, "portrait"));
const BRAND = ensureDir(join(PUBLIC, "brand"));

/** Working resolution for sampling. Output height is fixed; width follows the source aspect. */
const WORK_H = 1000;
const TARGET_POINTS = 18000;

// ─────────────────────────────── 1. Source ───────────────────────────────

/** A smooth 3D-shaded head-and-shoulders silhouette, no face (CLAUDE.md §6). */
function placeholderBustSvg(w = 1000, h = 1250) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 1000 1250">
  <defs>
    <radialGradient id="head" cx="0.36" cy="0.32" r="0.85">
      <stop offset="0" stop-color="#f2f2f2"/>
      <stop offset="0.45" stop-color="#a8a8a8"/>
      <stop offset="0.85" stop-color="#3a3a3a"/>
      <stop offset="1" stop-color="#1c1c1c"/>
    </radialGradient>
    <radialGradient id="body" cx="0.32" cy="0.18" r="1.0">
      <stop offset="0" stop-color="#e0e0e0"/>
      <stop offset="0.5" stop-color="#8c8c8c"/>
      <stop offset="0.9" stop-color="#2c2c2c"/>
      <stop offset="1" stop-color="#151515"/>
    </radialGradient>
    <linearGradient id="neck" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9a9a9a"/>
      <stop offset="0.6" stop-color="#4a4a4a"/>
      <stop offset="1" stop-color="#222"/>
    </linearGradient>
  </defs>
  <!-- shoulders: rounded trapezoid -->
  <path fill="url(#body)" d="M120 1250 C 100 1080, 150 960, 300 905 C 380 878, 430 860, 455 830
    L 545 830 C 570 860, 620 878, 700 905 C 850 960, 900 1080, 880 1250 Z"/>
  <!-- neck -->
  <path fill="url(#neck)" d="M418 640 L 582 640 L 596 860 C 560 900, 440 900, 404 860 Z"/>
  <!-- ears -->
  <ellipse cx="302" cy="455" rx="30" ry="62" fill="#5a5a5a"/>
  <ellipse cx="698" cy="455" rx="30" ry="62" fill="#2e2e2e"/>
  <!-- head -->
  <path fill="url(#head)" d="M500 140 C 625 140, 705 235, 705 380 C 705 520, 650 640, 560 700
    C 530 720, 470 720, 440 700 C 350 640, 295 520, 295 380 C 295 235, 375 140, 500 140 Z"/>
</svg>`;
}

/** Remove the background; on failure use a radial alpha mask (CLAUDE.md §6). */
async function cutout(inputPath) {
  try {
    const { removeBackground } = await import("@imgly/background-removal-node");
    const blob = await removeBackground(`file://${inputPath.replace(/\\/g, "/")}`);
    const buf = Buffer.from(await blob.arrayBuffer());
    log("portrait", "background removed with @imgly/background-removal-node");
    return { buffer: await sharp(buf).png().toBuffer(), method: "imgly" };
  } catch (err) {
    log("portrait", `background removal unavailable (${err?.message ?? err}); using radial alpha mask`);
    const meta = await sharp(inputPath).metadata();
    const w = meta.width;
    const h = meta.height;
    const mask = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        <defs><radialGradient id="m" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0.55" stop-color="#fff"/><stop offset="1" stop-color="#000"/>
        </radialGradient></defs>
        <rect width="100%" height="100%" fill="url(#m)"/></svg>`,
    );
    const alpha = await sharp(mask).greyscale().raw().toBuffer();
    const buffer = await sharp(inputPath)
      .removeAlpha()
      .joinChannel(alpha, { raw: { width: w, height: h, channels: 1 } })
      .png()
      .toBuffer();
    return { buffer, method: "radial-mask" };
  }
}

async function loadSource() {
  const input = findInput("portrait");
  if (input) {
    log("portrait", `using ${input}`);
    const { buffer, method } = await cutout(input);
    return { png: buffer, placeholder: false, note: `from assets-input (${method})`, input };
  }
  log("portrait", "assets-input/portrait.jpg missing → generating placeholder bust");
  const png = await sharp(Buffer.from(placeholderBustSvg())).png().toBuffer();
  return { png, placeholder: true, note: "assets-input/portrait.jpg missing — generated placeholder bust", input: null };
}

// ─────────────────────────────── 2. Maps ───────────────────────────────

/** Two-pass chamfer distance transform: distance (px) from each opaque pixel to the nearest transparent one. */
function distanceToEdge(mask, w, h) {
  const INF = 1e9;
  const d = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) d[i] = mask[i] ? INF : 0;
  const A = 1;
  const B = Math.SQRT2;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!d[i]) continue;
      let v = d[i];
      if (x > 0) v = Math.min(v, d[i - 1] + A);
      else v = Math.min(v, A);
      if (y > 0) {
        v = Math.min(v, d[i - w] + A);
        if (x > 0) v = Math.min(v, d[i - w - 1] + B);
        if (x < w - 1) v = Math.min(v, d[i - w + 1] + B);
      } else v = Math.min(v, A);
      d[i] = v;
    }
  }
  for (let y = h - 1; y >= 0; y--) {
    for (let x = w - 1; x >= 0; x--) {
      const i = y * w + x;
      if (!d[i]) continue;
      let v = d[i];
      if (x < w - 1) v = Math.min(v, d[i + 1] + A);
      else v = Math.min(v, A);
      if (y < h - 1) {
        v = Math.min(v, d[i + w] + A);
        if (x < w - 1) v = Math.min(v, d[i + w + 1] + B);
        if (x > 0) v = Math.min(v, d[i + w - 1] + B);
      } else v = Math.min(v, A);
      d[i] = v;
    }
  }
  return d;
}

/** Face centre ≈ centroid of the opaque pixels in the top 40% of the figure. */
function faceCentre(mask, w, h) {
  let top = h;
  let bottom = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (mask[y * w + x]) {
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
  const limit = top + (bottom - top) * 0.4;
  let sx = 0;
  let sy = 0;
  let n = 0;
  for (let y = top; y < limit; y++)
    for (let x = 0; x < w; x++)
      if (mask[y * w + x]) {
        sx += x;
        sy += y;
        n++;
      }
  return n ? { x: sx / n, y: sy / n, extent: bottom - top } : { x: w / 2, y: h / 3, extent: h };
}

// ─────────────────────────────── 3. Run ───────────────────────────────

async function main() {
  const source = await loadSource();
  writeFileSync(join(OUT, "cutout.png"), source.png);

  // Normalise to the working size, keeping aspect.
  const resized = await sharp(source.png).resize({ height: WORK_H }).ensureAlpha().png().toBuffer();
  const { width: W, height: H } = await sharp(resized).metadata();

  const alpha = await sharp(resized).extractChannel("alpha").raw().toBuffer();
  // Step 3: greyscale + contrast boost.
  const grey = await sharp(resized)
    .flatten({ background: "#808080" })
    .greyscale()
    .normalise()
    .linear(1.2, -10)
    .raw()
    .toBuffer();

  const mask = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) mask[i] = alpha[i] > 127 ? 1 : 0;

  // Step 4: pseudo-depth = radial falloff from the face centre × luminance, blurred (σ≈8).
  const face = faceCentre(mask, W, H);
  const rawDepth = Buffer.alloc(W * H);
  const radius = face.extent * 0.75;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (!mask[i]) continue;
      const r = Math.hypot(x - face.x, (y - face.y) * 0.8) / radius;
      const falloff = Math.max(0, 1 - r * r);
      const lum = grey[i] / 255;
      rawDepth[i] = Math.round(255 * Math.min(1, falloff * (0.65 + 0.35 * lum) + 0.08));
    }
  }
  const depth = await sharp(rawDepth, { raw: { width: W, height: H, channels: 1 } }).blur(8).raw().toBuffer();
  await sharp(depth, { raw: { width: W, height: H, channels: 1 } }).png().toFile(join(OUT, "depth.png"));

  // Step 5: sample points on a jittered grid sized to hit the target count.
  const dist = distanceToEdge(mask, W, H);
  let maxDist = 0;
  let opaque = 0;
  for (let i = 0; i < W * H; i++) {
    if (mask[i]) opaque++;
    if (dist[i] > maxDist) maxDist = dist[i];
  }
  const step = Math.sqrt(opaque / TARGET_POINTS);
  const rand = mulberry32(20270122);
  const half = H / 2;
  const data = [];
  for (let gy = step / 2; gy < H; gy += step) {
    for (let gx = step / 2; gx < W; gx += step) {
      const x = Math.min(W - 1, Math.max(0, Math.round(gx + (rand() - 0.5) * step * 0.9)));
      const y = Math.min(H - 1, Math.max(0, Math.round(gy + (rand() - 0.5) * step * 0.9)));
      const i = y * W + x;
      if (alpha[i] / 255 <= 0.5) continue;
      data.push(
        (x - W / 2) / half, // x, -aspect..aspect
        -(y - H / 2) / half, // y, -1..1
        depth[i] / 255,
        grey[i] / 255,
        Math.min(1, dist[i] / maxDist),
      );
    }
  }
  const count = data.length / 5;
  const header = Buffer.from(
    JSON.stringify({
      count,
      stride: 5,
      fields: ["x", "y", "depth", "luminance", "edgeDistance"],
      aspect: W / H,
      placeholder: source.placeholder,
    }),
  );
  const headerLen = Math.ceil(header.length / 4) * 4;
  const out = Buffer.alloc(4 + headerLen + count * 5 * 4, 0x20);
  out.writeUInt32LE(headerLen, 0);
  header.copy(out, 4);
  const floats = new Float32Array(data);
  Buffer.from(floats.buffer).copy(out, 4 + headerLen);
  writeFileSync(join(OUT, "points.bin"), out);
  log("portrait", `points.bin: ${count} points (${(out.length / 1024).toFixed(0)} KB)`);

  // Step 6: dithered blue dot portrait for reduced motion and the final fallback.
  await writeStatic({ W, H, mask, grey, dist, maxDist });

  // Step 7: avatar.
  const avatar = await writeAvatar(source);

  updateManifest({
    portrait: { ...(source.placeholder ? { placeholder: true } : {}), note: source.note },
    avatar,
  });
}

const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

async function writeStatic({ W, H, mask, grey, dist, maxDist }) {
  const SCALE = 0.9; // output 900px tall
  const cell = 6;
  const rand = mulberry32(7);
  const dots = [];
  for (let gy = 0, row = 0; gy < H; gy += cell / SCALE, row++) {
    for (let gx = 0, col = 0; gx < W; gx += cell / SCALE, col++) {
      const x = Math.floor(gx);
      const y = Math.floor(gy);
      const i = y * W + x;
      if (!mask[i]) continue;
      const ink = 1 - grey[i] / 255;
      const edge = 1 - Math.min(1, dist[i] / maxDist);
      // Right and top edges dissolve, as in the live version.
      const nx = x / W;
      const ny = 1 - y / H;
      const dissolve = edge * 0.55 + Math.max(0, nx - 0.5) * 0.6 + Math.max(0, ny - 0.6) * 0.6;
      const v = 0.25 + ink * 0.7;
      if (v < BAYER4[(row % 4) * 4 + (col % 4)]) continue;
      const px = x * SCALE;
      const py = y * SCALE;
      if (dissolve > 0.42 && rand() < Math.min(0.85, (dissolve - 0.42) * 2.5)) {
        // drift outward, up and to the right
        const k = 10 + rand() * 120 * dissolve;
        const ang = -Math.PI / 4 + (rand() - 0.5) * 1.6;
        dots.push(`<circle cx="${(px + Math.cos(ang) * k).toFixed(1)}" cy="${(py + Math.sin(ang) * k).toFixed(1)}" r="${(0.8 + rand() * 1.2).toFixed(2)}" fill="${TOKENS.blue}" opacity="${(0.35 + rand() * 0.5).toFixed(2)}"/>`);
        continue;
      }
      dots.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(1.1 + ink * 1.5).toFixed(2)}" fill="__CORE__"/>`);
    }
  }
  const w = Math.round(W * SCALE + 160);
  const h = Math.round(H * SCALE);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${dots.join("")}</svg>`;
  // static.png: all-blue dots (reduced motion, promo panel 1).
  // static-ink.png: ink core with blue drifting dust, like the live particles (hero poster).
  await sharp(Buffer.from(svg.replaceAll("__CORE__", TOKENS.blue))).png({ compressionLevel: 9, palette: true }).toFile(join(OUT, "static.png"));
  await sharp(Buffer.from(svg.replaceAll("__CORE__", TOKENS.ink))).png({ compressionLevel: 9, palette: true }).toFile(join(OUT, "static-ink.png"));
  log("portrait", `static.png + static-ink.png: ${dots.length} dots`);
}

async function writeAvatar(source) {
  const avatarInput = findInput("avatar") ?? source.input;
  const circle = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><circle cx="48" cy="48" r="48" fill="#fff"/></svg>`,
  );
  if (avatarInput) {
    await sharp(avatarInput)
      .resize(96, 96, { fit: "cover", position: sharp.strategy.attention })
      .composite([{ input: circle, blend: "dest-in" }])
      .png()
      .toFile(join(BRAND, "avatar.png"));
    log("avatar", `avatar.png from ${avatarInput}`);
    return { note: "from assets-input" };
  }
  // No photo at all: an "RP" monogram in brand colours.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96">
    <circle cx="48" cy="48" r="48" fill="${TOKENS.blue}"/>
    <text x="48" y="61" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="38" fill="${TOKENS.ink}" letter-spacing="-1">RP</text>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(join(BRAND, "avatar.png"));
  log("avatar", "no avatar/portrait photo → RP monogram placeholder");
  return { placeholder: true, note: "assets-input/avatar.jpg missing — RP monogram" };
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

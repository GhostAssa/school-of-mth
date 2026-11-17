// IMAGERY.md §3 — Wins card images: 16:10, 1600px, blue duotone at 35%, AVIF + WebP + JPG.
// Each card also gets a `-raw` WebP (true colour) that the card fades to on hover.
// Missing win-N.jpg → generated "Photo coming soon" card, flagged as a placeholder.
import sharp from "sharp";
import { join } from "node:path";
import { PUBLIC, TOKENS, ensureDir, findInput, log, updateManifest } from "./lib.mjs";

const OUT = ensureDir(join(PUBLIC, "results"));
const W = 1600;
const H = 1000;
const GLYPHS = ["∫", "∑", "√"];

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const SHADOW = hex(TOKENS.ink);
const HIGHLIGHT = hex(TOKENS.blueSoft);

async function duotone(input) {
  const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 3) {
    const l = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    for (let c = 0; c < 3; c++) {
      const tone = SHADOW[c] + (HIGHLIGHT[c] - SHADOW[c]) * l;
      out[i + c] = Math.round(data[i + c] * 0.65 + tone * 0.35);
    }
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } });
}

function placeholderSvg(n) {
  const cell = 32;
  let lines = "";
  for (let x = 0; x <= W; x += cell) lines += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
  for (let y = 0; y <= H; y += cell) lines += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="100%" height="100%" fill="${TOKENS.ink2}"/>
    <g stroke="rgba(47,123,255,0.12)" stroke-width="1">${lines}</g>
    <text x="${W * 0.62}" y="${H * 0.78}" text-anchor="middle" font-family="Cambria Math, Times New Roman, serif" font-size="720" fill="${TOKENS.blue}" fill-opacity="0.2">${GLYPHS[(n - 1) % GLYPHS.length]}</text>
    <text x="80" y="${H - 80}" font-family="JetBrains Mono, Consolas, monospace" font-size="34" letter-spacing="3" fill="${TOKENS.grey}">PHOTO COMING SOON</text>
  </svg>`;
}

async function main() {
  const manifest = [];
  for (let n = 1; n <= 3; n++) {
    const input = findInput(`win-${n}`);
    if (input) {
      const raw = await sharp(input).resize(W, H, { fit: "cover", position: sharp.strategy.attention }).toBuffer();
      await sharp(raw).webp({ quality: 78 }).toFile(join(OUT, `win-${n}-raw.webp`));
      const buf = await (await duotone(raw)).png().toBuffer();
      await write(n, buf);
      manifest.push({ note: `from ${input}` });
      log("wins", `win-${n} processed`);
    } else {
      const buf = await sharp(Buffer.from(placeholderSvg(n))).png().toBuffer();
      await write(n, buf);
      await sharp(buf).webp({ quality: 80 }).toFile(join(OUT, `win-${n}-raw.webp`));
      manifest.push({ placeholder: true, note: `assets-input/win-${n}.jpg missing — generated card` });
      log("wins", `win-${n} missing → placeholder card`);
    }
  }
  updateManifest({ wins: manifest });
}

async function write(n, buf) {
  await sharp(buf).avif({ quality: 55 }).toFile(join(OUT, `win-${n}.avif`));
  await sharp(buf).webp({ quality: 78 }).toFile(join(OUT, `win-${n}.webp`));
  await sharp(buf).jpeg({ quality: 80, mozjpeg: true }).toFile(join(OUT, `win-${n}.jpg`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

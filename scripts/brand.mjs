// IMAGERY.md §1 + §6 — static brand files and the film-grain tile.
// logo-dark.svg, logo-light.svg, mark.svg, favicon.svg, apple-touch-icon.png, icon-512.png, noise.png
import sharp from "sharp";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { PUBLIC, TOKENS, ensureDir, log, mulberry32 } from "./lib.mjs";

const OUT = ensureDir(join(PUBLIC, "brand"));

// The radical sign that doubles as a tick. viewBox 0 0 100 100, stroke = 12% of height.
const MARK_PATH = "M14 58 L30 80 L58 16 L90 16";
const markGroup = (color) =>
  `<path d="${MARK_PATH}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">${markGroup(TOKENS.blue)}</svg>`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" rx="22" fill="${TOKENS.ink}"/>
  <g transform="translate(14 16) scale(0.72)">${markGroup(TOKENS.blue)}</g>
</svg>`;

const logo = (wordColor) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 64" width="230" height="64">
  <g transform="scale(0.64)">${markGroup(TOKENS.blue)}</g>
  <text x="74" y="24" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-weight="500" font-size="18" fill="${TOKENS.grey}">School of</text>
  <text x="72" y="60" font-family="'Space Grotesk', 'Segoe UI', Arial, sans-serif" font-weight="700" font-size="40" letter-spacing="-1.4" fill="${wordColor}">MTH</text>
</svg>`;

async function main() {
  writeFileSync(join(OUT, "mark.svg"), mark);
  writeFileSync(join(OUT, "favicon.svg"), favicon);
  writeFileSync(join(OUT, "logo-dark.svg"), logo("#FFFFFF"));
  writeFileSync(join(OUT, "logo-light.svg"), logo(TOKENS.black));

  await sharp(Buffer.from(favicon), { density: 600 }).resize(180, 180).png().toFile(join(OUT, "apple-touch-icon.png"));
  await sharp(Buffer.from(favicon), { density: 1200 }).resize(512, 512).png().toFile(join(OUT, "icon-512.png"));

  // 128px film-grain tile, shown at 2% opacity over the page.
  const rand = mulberry32(42);
  const px = Buffer.alloc(128 * 128 * 4);
  for (let i = 0; i < 128 * 128; i++) {
    const v = Math.round(rand() * 255);
    px[i * 4] = v;
    px[i * 4 + 1] = v;
    px[i * 4 + 2] = v;
    px[i * 4 + 3] = 255;
  }
  await sharp(px, { raw: { width: 128, height: 128, channels: 4 } }).png().toFile(join(OUT, "noise.png"));

  log("brand", "logo, mark, favicon, touch icons and noise tile written");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

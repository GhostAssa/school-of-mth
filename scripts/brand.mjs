// IMAGERY.md §1 — static brand files: logo.svg, mark.svg, favicon.svg, apple-touch-icon.png, icon-512.png.
import sharp from "sharp";
import { rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PUBLIC, TOKENS, ensureDir, log } from "./lib.mjs";

const OUT = ensureDir(join(PUBLIC, "brand"));

// The radical sign that doubles as a tick. viewBox 0 0 100 100, stroke = 12% of height.
const MARK_PATH = "M14 58 L30 80 L58 16 L90 16";
const markPath = `<path d="${MARK_PATH}" fill="none" stroke="${TOKENS.blue}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">${markPath}</svg>`;

// The mark in --blue on white, inside a 1px --line rounded square.
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect x="0.5" y="0.5" width="99" height="99" rx="22" fill="${TOKENS.white}" stroke="${TOKENS.line}"/>
  <g transform="translate(14 14) scale(0.72)">${markPath}</g>
</svg>`;

// "School of" in Poppins 400 grey at 0.55×, above "MTH" in Poppins 600 ink; the mark as tall as both.
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 52" width="150" height="52">
  <g transform="scale(0.52)">${markPath}</g>
  <text x="58" y="20" font-family="Poppins, 'Segoe UI', Arial, sans-serif" font-weight="400" font-size="14" fill="${TOKENS.grey}">School of</text>
  <text x="57" y="45" font-family="Poppins, 'Segoe UI', Arial, sans-serif" font-weight="600" font-size="26" letter-spacing="-0.5" fill="${TOKENS.ink}">MTH</text>
</svg>`;

async function main() {
  writeFileSync(join(OUT, "mark.svg"), mark);
  writeFileSync(join(OUT, "favicon.svg"), favicon);
  writeFileSync(join(OUT, "logo.svg"), logo);
  // v1 leftovers
  for (const old of ["logo-dark.svg", "logo-light.svg", "noise.png"]) rmSync(join(OUT, old), { force: true });

  await sharp(Buffer.from(favicon), { density: 600 }).resize(180, 180).png().toFile(join(OUT, "apple-touch-icon.png"));
  await sharp(Buffer.from(favicon), { density: 1200 }).resize(512, 512).png().toFile(join(OUT, "icon-512.png"));

  log("brand", "logo, mark, favicon and touch icons written");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

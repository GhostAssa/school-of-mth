// Static brand files: logo.svg, mark.svg, favicon.svg, apple-touch-icon.png, icon-512.png.
import sharp from "sharp";
import { rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PUBLIC, TOKENS, ensureDir, log } from "./lib.mjs";

const OUT = ensureDir(join(PUBLIC, "brand"));

// The crest-R mark (viewBox 0 0 100 100). Keep in sync with src/components/brand/Mark.tsx.
const MARK = `
  <path d="M50 4 L90 16 V48 C90 72 72 88 50 96 C28 88 10 72 10 48 V16 Z" fill="${TOKENS.navy}"/>
  <path d="M50 10 L84 20 V48 C84 68 69 82 50 89 C31 82 16 68 16 48 V20 Z" fill="none" stroke="${TOKENS.sky}" stroke-width="2" opacity="0.55"/>
  <path d="M37 71 V31 H51.5 A11.5 11.5 0 0 1 51.5 54 H37" fill="none" stroke="${TOKENS.white}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M50 54 L65 71" fill="none" stroke="${TOKENS.sky}" stroke-width="9" stroke-linecap="round"/>`;

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">${MARK}</svg>`;

// Browser tab: the crest on its own (transparent), so it reads at 16px.
const favicon = mark;

// Home-screen icons: the crest centred on white.
const appIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" fill="${TOKENS.white}"/>
  <g transform="translate(16 16) scale(0.68)">${MARK}</g>
</svg>`;

// "School of" in Poppins 400 grey above "MTH" in Poppins 600 ink; the crest as tall as both.
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 52" width="150" height="52">
  <g transform="scale(0.52)">${MARK}</g>
  <text x="58" y="20" font-family="Poppins, 'Segoe UI', Arial, sans-serif" font-weight="400" font-size="14" fill="${TOKENS.grey}">School of</text>
  <text x="57" y="45" font-family="Poppins, 'Segoe UI', Arial, sans-serif" font-weight="600" font-size="26" letter-spacing="-0.5" fill="${TOKENS.ink}">MTH</text>
</svg>`;

async function main() {
  writeFileSync(join(OUT, "mark.svg"), mark);
  writeFileSync(join(OUT, "favicon.svg"), favicon);
  writeFileSync(join(OUT, "logo.svg"), logo);
  // v1 leftovers
  for (const old of ["logo-dark.svg", "logo-light.svg", "noise.png"]) rmSync(join(OUT, old), { force: true });

  await sharp(Buffer.from(appIcon), { density: 600 }).resize(180, 180).png().toFile(join(OUT, "apple-touch-icon.png"));
  await sharp(Buffer.from(appIcon), { density: 1200 }).resize(512, 512).png().toFile(join(OUT, "icon-512.png"));

  log("brand", "crest logo, mark, favicon and touch icons written");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

// IMAGERY.md §7 — screenshot each 1080×1920 flyer to flyers/school-of-mth-flyer-N.png.
// The flyers are files for RichProff to share (WhatsApp status / Instagram story); the site no longer shows them.
// Expects the site running locally (`npm run assets` starts `next start` for you, or set PROMO_BASE_URL).
// Local-only: Playwright is a devDependency and never part of `next build`.
import { chromium } from "playwright";
import { join } from "node:path";
import { ROOT, ensureDir, log } from "./lib.mjs";

const BASE = process.env.PROMO_BASE_URL ?? "http://localhost:3000";
const OUT = ensureDir(join(ROOT, "flyers"));
const NAMES = ["", "struggling", "early-bird", "three-courses", "how-well"];

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  // Render the line art fully drawn (animations paused) so every export is identical.
  await page.addInitScript(() => {
    try {
      localStorage.setItem("som-animations-paused", "1");
    } catch {}
  });
  for (let n = 1; n <= 4; n++) {
    await page.goto(`${BASE}/promo?panel=${n}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const panel = page.locator(`[data-panel="${n}"]`);
    await panel.waitFor();
    const file = `school-of-mth-flyer-${n}-${NAMES[n]}.png`;
    await panel.screenshot({ path: join(OUT, file) });
    log("flyers", file);
  }
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

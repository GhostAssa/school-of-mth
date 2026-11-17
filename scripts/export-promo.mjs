// IMAGERY.md §5 — screenshot each 1080×1920 promo panel to public/promo/panel-N.png.
// Expects the site running locally (scripts/assets.mjs starts `next start` for you).
// Local-only: Playwright is a devDependency and never part of `next build`.
import { chromium } from "playwright";
import { join } from "node:path";
import { PUBLIC, ensureDir, log } from "./lib.mjs";

const BASE = process.env.PROMO_BASE_URL ?? "http://localhost:3123";
const OUT = ensureDir(join(PUBLIC, "promo"));

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (let n = 1; n <= 4; n++) {
    await page.goto(`${BASE}/promo?panel=${n}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const panel = page.locator(`[data-panel="${n}"]`);
    await panel.waitFor();
    await panel.screenshot({ path: join(OUT, `panel-${n}.png`) });
    log("promo", `panel-${n}.png`);
  }
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

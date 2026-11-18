// `npm run assets` — the whole image pipeline, re-runnable whenever RichProff swaps photos in.
// photos → brand → next build → next start → promo screenshots.
import { spawn, spawnSync } from "node:child_process";
import { ROOT, log } from "./lib.mjs";

const PORT = 3123;
const npx = process.platform === "win32" ? "npx.cmd" : "npx";

function run(cmd, args) {
  const res = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", shell: process.platform === "win32" });
  if (res.status !== 0) throw new Error(`${cmd} ${args.join(" ")} failed`);
}

async function waitFor(url, timeoutMs = 60_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`timed out waiting for ${url}`);
}

async function main() {
  run("node", ["scripts/photos.mjs"]);
  run("node", ["scripts/brand.mjs"]);

  if (process.argv.includes("--skip-promo")) return;

  log("assets", "building the site to render promo panels…");
  run(npx, ["next", "build"]);
  const server = spawn(npx, ["next", "start", "-p", String(PORT)], {
    cwd: ROOT,
    stdio: "ignore",
    shell: process.platform === "win32",
  });
  try {
    await waitFor(`http://localhost:${PORT}/promo`);
    process.env.PROMO_BASE_URL = `http://localhost:${PORT}`;
    run("node", ["scripts/export-promo.mjs"]);
  } finally {
    if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"]);
    else server.kill();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

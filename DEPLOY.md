# DEPLOY.md — School of MTH (v2)

Agent steps for checking and shipping the build. The repo owner handles account-level steps (GitHub, the Vercel dashboard) separately.

## 1. Pre-deploy checks

Run these in order, and fix any failure before moving on:

```bash
node scripts/photos.mjs           # process assets-input/ → public/photos, public/brand
npm run build && npm run start &  # needed for the promo export
node scripts/export-promo.mjs     # → flyers/school-of-mth-flyer-1..4-*.png (Playwright, local only)
npm run lint
npx tsc --noEmit
npm run build
npx @lhci/cli autorun --collect.url=http://localhost:3000
npx @lhci/cli autorun --collect.url=http://localhost:3000 --collect.settings.preset=desktop
```

Then confirm:
- The build prints the table of remaining `placeholder: true` fields. Placeholders are expected until RichProff's real content is in.
- No console errors at `/` or `/promo`.
- The package builder works end to end: select, compute the price, copy, and open the WhatsApp link with the encoded text.
- Temporarily set the system clock past 25 Dec 2026 23:59 WAT (or inject a `now` override in a test) and check that the switch to Normal pricing works on the Packages cards, the builder and the countdown.
- Lighthouse targets from `CLAUDE.md §5` are met.
- There are no traces of v1 left: no `three`, `@react-three/*`, `@imgly/*`, `points.bin` or `ParticlePortrait` anywhere (`grep -ri` the repo).

## 2. Vercel configuration

- Framework preset: Next.js (auto-detected). No `vercel.json` is needed.
- `package.json` → `"engines": { "node": ">=20" }`.
- `sharp` and `playwright` are **devDependencies**, used only by `scripts/`. `next build` must never import them.
- Commit the processed `public/photos/*` and `public/brand/*` (and the `flyers/` PNGs) so Vercel only runs `next build`.
- In `next.config.ts`, add long-cache headers for `/photos/*`, `/promo/*` and `/brand/*`.

## 3. Ship

```bash
git add -A
git commit -m "feat: School of MTH v2 minimal redesign"
git push origin main
```

If the Vercel CLI is installed and authenticated, run `npx vercel --prod`. Otherwise, stop after the push and report that the repo is ready for Vercel to import or auto-deploy.

## 4. Error fallbacks

| Failure | Fix |
|---|---|
| Vercel build fails on `sharp` / `playwright` | Move them to `devDependencies` and make sure nothing under `src/` imports them. Commit the generated assets instead. |
| Build still references removed v1 packages | `grep -ri "three\|react-three\|imgly\|ParticlePortrait" src scripts package.json`, then remove every hit, reinstall and rebuild. |
| `animation-timeline` warnings in older browsers | This is expected. Make sure the `@supports (animation-timeline: view())` guard and the Framer fallback are in place. |
| Fonts fall back in production | Use `next/font/google`, not a `<link>` tag. Check that the weights in the import match those used in CSS. |
| WhatsApp link opens with a broken message | Encode with `encodeURIComponent`, not a manual replace, and check that the ₦ sign survives as `%E2%82%A6`. |
| `git push` rejected (no remote, or not authorised) | Stop and report it. Don't create remotes or tokens. |

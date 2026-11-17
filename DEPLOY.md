# DEPLOY.md — School of MTH

Agent steps for verifying and shipping the build. The repo owner handles the account-level steps (GitHub, Vercel dashboard) separately.

## 1. Pre-deploy checks

Run these in order. Fix anything that fails before moving on.

```bash
npm run assets          # portrait, wins, promo PNGs (see IMAGERY.md)
npm run lint
npx tsc --noEmit
npm run build
npm run start &         # then:
npx @lhci/cli autorun --collect.url=http://localhost:3000 --collect.settings.preset=desktop
npx @lhci/cli autorun --collect.url=http://localhost:3000
```

Then confirm:
- The build output lists every remaining `placeholder: true` field (expected until real content arrives).
- No console errors at `/` or `/promo`.
- The Lighthouse targets in `CLAUDE.md §5` are met.

## 2. Vercel configuration

- Framework preset: Next.js (auto-detected). No `vercel.json` needed unless one of the cases below applies.
- Node version: set `"engines": { "node": ">=20" }` in `package.json`.
- The Playwright promo-export step must **not** run during the Vercel build. Commit the generated `public/promo/*.png` and `public/portrait/*` to the repo so Vercel only runs `next build`.
- Add long-cache headers for `/portrait/*` and `/promo/*` via `next.config.ts` `headers()`.

## 3. Ship

```bash
git add -A
git commit -m "feat: School of MTH site"
git push origin main
```

If the Vercel CLI is available and authenticated:

```bash
npx vercel --prod
```

Otherwise, stop after pushing and report that the repo is ready to import in Vercel.

## 4. Error fallbacks

| Failure | Fix |
|---|---|
| Vercel build fails on `@imgly/background-removal-node` or `sharp` native binaries | These are build-time-only scripts. Move them to `devDependencies` and make sure `next build` never imports them. Commit the processed outputs instead. |
| Vercel build fails on Playwright | Same as above: it's a local-only export step. Move it to `devDependencies` and keep it out of the `build` script. |
| `three` / r3f SSR error ("window is not defined") | Import `ParticlePortrait` with `next/dynamic(() => import(...), { ssr: false })`. |
| Build exceeds memory | Set `NODE_OPTIONS=--max-old-space-size=4096` in the Vercel project env and re-deploy. |
| `points.bin` 404s in production | Check it's in `public/portrait/` and committed (not gitignored), and fetch it with an absolute path `/portrait/points.bin`. |
| Fonts fall back in production | Confirm `next/font` is used, not a `<link>` to Google Fonts. |
| `git push` rejected (no remote / no auth) | Stop and report it. Don't create remotes or tokens yourself. |

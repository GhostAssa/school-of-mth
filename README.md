# School of MTH

One-page marketing and portfolio site for **School of MTH**, RichProff's first-year maths tutorials (MTH101 + MTH102, 2026/2027 session).

Built from the brief in this folder: `CLAUDE.md` (stack and acceptance criteria), `DESIGN.md`, `CONTENT.md`, `IMAGERY.md` and `DEPLOY.md`. Judgement calls are logged in `DECISIONS.md`.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · three.js + @react-three/fiber · Lenis

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server. Placeholder content shows a small dashed "placeholder" badge. |
| `npm run build` | Production build. Prints a table of every remaining placeholder field. |
| `npm run lint` / `npm run typecheck` | ESLint / `tsc --noEmit` |
| `npm run assets` | Full image pipeline: portrait → wins → brand → build → promo PNG export |
| `npm run assets -- --skip-promo` | Same, without the build and Playwright step |

The asset scripts need Playwright's Chromium for the promo export: `npx playwright install chromium`.

## Swapping in real content

**Words and numbers.** Everything lives in [`src/content/site.ts`](src/content/site.ts). Replace a placeholder value and delete its `placeholder: true` flag. The build output lists what's left.

**Photos.** Drop files into [`assets-input/`](assets-input/README.md) and run `npm run assets`:

- `portrait.jpg` becomes the hero particle portrait, the static dot portrait and promo panel 1
- `avatar.jpg` becomes the round avatar in the "Book a free consult" pill
- `win-1.jpg` … `win-3.jpg` become the Wins card images (16:10, blue duotone, AVIF/WebP/JPG)

Placeholder flags for images clear automatically (`src/content/generated-assets.json`). For proper background removal on the portrait, first run `npm i -D @imgly/background-removal-node`. Without it, the pipeline falls back to a radial alpha mask.

Commit the regenerated files in `public/` and `src/content/generated-assets.json`. Vercel only runs `next build`.

## Structure

```
assets-input/          raw photos (git-ignored)
public/brand|portrait|results|promo   processed assets (committed)
scripts/               build-time image pipeline (sharp, Playwright)
src/app/               page.tsx (one-pager), promo/ (panel renderer), opengraph-image.tsx
src/components/        nav, hero, sections, ui, brand, promo
src/content/site.ts    all copy
src/lib/               countdown, scramble, reduced motion, placeholder report
```

## Deploy

See `DEPLOY.md`. Vercel auto-detects Next.js; no `vercel.json` is needed.

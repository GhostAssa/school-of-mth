# School of MTH

Single-page site for School of MTH, RichProff's first-year maths tutorials (MTH101 + MTH102). Built with Next.js 15, Tailwind CSS v4, Framer Motion and Lenis.

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # also prints the table of remaining placeholder content
npm run lint
npm run typecheck
npm run assets       # photos → brand files → build → promo PNG export (needs Playwright's Chromium)
```

## Editing content

All copy, prices and dates are in `src/content/site.ts`. Anything marked `placeholder: true` is sample content waiting for RichProff's real version. Replace the text and delete the flag. During `next dev` a small "placeholder" badge marks these fields on the page. Production never shows it.

## Photos

Put RichProff's photos in `assets-input/` (see `assets-input/README.md`), then run `npm run assets`. Processed files go to `public/photos` and `public/brand`, and placeholders switch off automatically. Commit the outputs in `public/`.

## Checking the post–Early Bird state

Open `/?now=2026-12-26T00:00:00%2B01:00` to see Normal pricing, the ended Early Bird card and the "Classes start" countdown.

See `DECISIONS.md` for the judgement calls made during the build, and `DEPLOY.md` for shipping.

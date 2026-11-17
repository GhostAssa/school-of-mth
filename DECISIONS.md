# DECISIONS.md

Judgement calls made while building, as required by `CLAUDE.md`. Each entry: what, and why.

## Content and assets

1. **No input photos yet.** `assets-input/` was empty, and a sibling folder named `assests-input` (misspelled) next to the brief was also empty. The pipeline reads from `assets-input/` inside the repo, as `IMAGERY.md` specifies. Fallbacks in use:
   - **Portrait:** a generated, faceless head-and-shoulders bust (SVG rendered with `sharp`, 3D-shaded with radial gradients) runs through the same pipeline as a real photo would. Drop `portrait.jpg` in and run `npm run assets`.
   - **Avatar:** an "RP" monogram (blue disc, ink letters) instead of a crop of a placeholder bust, since a faceless avatar in a "Book a call" pill reads as broken.
   - **Wins images:** generated "Photo coming soon" cards (ink-2, grid paper, large glyph at 20%).
   - Each fallback is recorded in `src/content/generated-assets.json`, which `site.ts` reads, so the placeholder flags clear automatically once real photos are processed.
2. **Placeholder rendering of the bust in Node.** `IMAGERY.md` says "offscreen canvas"; Node has no canvas without a native dependency, so the bust is drawn as SVG and rasterised with `sharp` (already required). Same output, no extra dependency.
3. **Background removal** (`@imgly/background-removal-node`) is imported dynamically and only when a real `portrait.jpg` exists. It is **not installed** yet: it pulls a ~100 MB ONNX runtime and there is no photo to process. If it's missing or fails, the script uses the radial-alpha-mask fallback from `CLAUDE.md §6`. To enable: `npm i -D @imgly/background-removal-node`.
4. **Raw photos are git-ignored** (`assets-input/*`); the processed outputs in `public/` are committed, per `DEPLOY.md §2`.
5. **"Who teaches the classes?"** is flagged as a placeholder because `CONTENT.md` marks it "(confirm)". The "Support" course card is flagged too ("confirm the support channel").
6. **Topic chips on promo panel 3** use six topics from the (placeholder) Courses topic lists: Quadratics, Trig identities, Logarithms (MTH101); Limits, Differentiation, Integration (MTH102).
7. **Placeholder build report.** `next build` prints a `console.table` of every remaining `placeholder: true` field (run from the page during the production build phase only, so nothing is logged in the browser).
8. **Site URL** in metadata is `https://schoolofmth.vercel.app` as a stand-in. Update `site.meta.url` once the real domain or Vercel URL is known.

## Design

9. **Muted headline text on light sections uses `--grey-dark`, not `--grey`.** `--grey` (#8A94AD) on `--paper` is 2.85:1, which fails WCAG AA even for large text. `--grey-dark` passes (≈7:1) and still reads as two-tone against `--black`. On dark sections the muted half stays `--grey` (≈6.6:1 on ink).
10. **Text on electric-blue fills is `--ink`, not white.** White on `#2F7BFF` is ≈3.9:1, which fails AA for normal-size button text. Ink on blue is ≈5.2:1. It also mirrors the reference more closely: allerstudio puts dark text on its lime buttons.
11. **Blue is never used for small text on light backgrounds** (≈3.6:1). Process step numbers on paper are `--grey-dark` with a small blue square marker; icons (non-text, 3:1 rule) stay blue.
12. **Hero h1 paints without an entrance animation.** It's the LCP element; fading it in would delay LCP. The course codes still scramble, and the eyebrow, sub-copy and CTAs rise in.
13. **The particle portrait sits on the right edge of its 55% column on desktop**, so the head clears the headline ("MTH101 & MTH102," at 104px is ~900px wide), and the shoulders bleed 120px into the Problem section.
14. **Nav menu:** the hamburger opens the full-screen ink menu on every breakpoint (as on the reference), not just mobile.
15. **"Enroll now" in the nav and floating pill scrolls to Pricing**, so students see both prices first. Every pricing/closing "Enroll now" and every "Book a consult" opens WhatsApp. `tel:` is used for the phone number.
16. **Wins scroll-jack is desktop-only (≥1024px) and off under reduced motion**, where it becomes the native swipe carousel.
17. **Promo phone frames render the live React panels scaled down**, not the PNGs, so they're always crisp and never out of sync. The download link points at `public/promo/panel-N.png`.
18. **OG image fonts** are committed WOFF subsets in `src/app/og-fonts/` (Space Grotesk 700 latin + latin-ext, JetBrains Mono 500 latin; all SIL OFL). `next/og`'s default font has no ₦ and its dynamic glyph fetch fails, and JetBrains Mono has no ₦ either, so that one glyph is set in Space Grotesk's latin-ext subset (verified in the font's cmap).

## Particles

19. **Dissolve maths.** The brief's formula `smoothstep(uDissolve - 0.25, uDissolve, aEdge * 0.6 + …)` would dissolve the interior first and fewer particles as `uDissolve` rises. It's implemented with the intended behaviour instead:
    - `edgeness = 1 - smoothstep(0, 0.35, edgeDistance)`, so boundary particles go first
    - `key = edgeness * 0.6 + rightBias + topBias + noise`
    - `threshold = 1.0 - (uDissolve - 0.35) * 1.77`, and `amount = smoothstep(threshold - 0.25, threshold, key)`

    The result: at the idle value (~0.35) the right shoulder and top of the head drift, and at 1.0 everything has blown away.
20. **`aLum` holds ink density (1 − luminance).** The particles are dark on light paper, so darker areas of the photo get bigger dots (a halftone), which keeps the figure's shading the right way round.
21. **`@react-three/drei` is not installed.** Nothing from it was needed: the camera fit, `Points` and the shader are a few lines of plain three/r3f. This saves bundle size and keeps the dependency list tight.
22. **Particle seeds and glyph flags** are derived deterministically from the point index at load time, not stored in `points.bin`, which keeps the file at 5 floats per point (~350 KB for 18k points).
23. **Static dot portrait** (`static.png`) is blue dots on a transparent background, so it works on the paper hero (reduced motion) and the ink promo panel.

## Performance (CLAUDE.md §6 ladder)

26. **Particles boot on first interaction** (pointer, touch, scroll, wheel, key) **or 6s after `load`**, not on page load. Until then the hero shows `static-ink.png`, a pre-rendered ink-and-blue dot portrait sized to match the live figure, and crossfades to the particles. This keeps the three.js bundle (~550 KB) and points.bin off the critical path.
27. **Hero copy rises in with transform only, no opacity fade**, so the LCP text is painted at first paint.
28. **framer-motion runs as `LazyMotion` + `m.*` with `domAnimation`** (`strict`), which roughly halves its bundle. The nav's `layout` animation (which needs the heavier `domMax` set) was dropped; the status strip's own height animation already gives the collapse effect.
29. **`content-visibility: auto`** on below-the-fold sections (not the hero, Problem, Track record or Wins, whose overlaps, sticky scroll-jack and counters need normal layout).
30. **Font subsets:** latin-ext only for Space Grotesk (it carries ₦ for the big prices). Inter uses `display: "optional"` because body copy is the LCP element, so a late swap doesn't re-paint it.
31. **three pinned to 0.182.** r3f 9.8 still constructs `THREE.Clock`, which logs a deprecation warning from three r183 on, and the brief requires zero console warnings.
32. **TypeScript pinned to 5.x.** TS 6 enables `noUncheckedSideEffectImports` by default, which Next 15's type declarations don't cover for global CSS imports.
33. **Lighthouse on this build machine is not representative.** Its `benchmarkIndex` is ~566, below the ~1000+ that Lighthouse's default 4× mobile CPU throttle assumes, and another long-running process made results swing by thousands of ms between identical runs. Measured results:

    | Run | Perf | A11y | Best practices | SEO |
    |---|---|---|---|---|
    | Mobile, 2× CPU (calibrated for this host) | 91 | 100 | 100 | 100 |
    | Mobile, default 4× CPU | 50–56 | 100 | 100 | 100 |
    | Desktop | 75–84 | 100 | 100 | 100 |

    The observed (unsimulated) LCP was 1.7–1.8 s, the same paint as FCP. Re-check with PageSpeed Insights against the deployed URL. If mobile is still below 85 there, the next steps are lowering the mobile particle budget and splitting more client components out of the first-load bundle.

## Stack

24. **`@eslint/eslintrc`** is added as a dev dependency. It's the standard bridge `eslint-config-next@15` needs under ESLint 9 flat config.
25. **`sharp` and `playwright`** are dev dependencies used only by `scripts/`. `next build` never imports them (`DEPLOY.md §4`).

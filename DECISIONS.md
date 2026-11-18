# DECISIONS.md: School of MTH v2

Judgement calls made while building the v2 minimal redesign, recorded per `CLAUDE.md`.

## Missing assets (CLAUDE.md §6)

- **No tutor photo** (`assets-input/tutor.jpg` is missing). The Tutor section shows the specified placeholder: a `--panel` 4:5 rounded rectangle with a 120px "RP" InitialAvatar and the three-bar mark. The Contact person row shows a 56px "RP" avatar. Drop `tutor.jpg` into `assets-input/` and run `npm run assets` to swap both in.
- **No class photos.** All eight slots render the graph-paper placeholder card with a rotating `∫ / Δ / √` glyph and a "Photo coming soon" chip. The dark provocation section therefore uses the plain `--night` background with the navy glow (IMAGERY.md §3).
- `scripts/photos.mjs` writes `src/content/generated-assets.json`. Components read that manifest, so real photos appear automatically after the script runs.

## Content

- **Placeholder sample copy** for the FAQ items that CONTENT.md marks only as "venue / catch-up policy / payment method". These are short, neutral answers that point to WhatsApp, flagged `placeholder: true`.
- **Single-course registration** is assumed to be allowed (matching the FAQ placeholder). It is controlled by `site.builder.singleCourse.allowed`. Setting it to `false` makes the two course tiles move together and shows "Both courses are taught together this session".
- **Hint line:** DESIGN.md §3.6 and CONTENT.md word the builder hint differently. CONTENT.md wins, so it reads "Tap a block to add it. Tap it again to remove it."
- **Price line with nothing selected** shows "Your price: —".
- **Package CTAs** ("Claim Early Bird", "Register") open WhatsApp prefilled with the both-courses enquiry message. "Start a chat" uses the "having a look around" message.

## Time and pricing

- **Early Bird deadline:** `2026-12-25T23:59:00+01:00` (WAT). Early Bird applies while `now <` that moment, matching "before 25 Dec 2026 23:59 WAT".
- **Hydration-safe time:** server and client first render with the build time (`NEXT_PUBLIC_BUILD_TIME`, set in `next.config.ts`), then switch to the real clock after mount. A page built before the deadline and viewed after it corrects itself within a frame.
- **Testing override:** `/?now=2026-12-26T00:00:00%2B01:00` pretends it is that time. Use it to check the Normal-pricing switch (DEPLOY.md §1).
- Date logic lives in `lib/dates.ts`, which is server-safe (used by the OG image and `lib/enquiry.ts`). The `useNow` hook lives in `lib/countdown.ts`.

## Design

- **Mobile H1 size:** the spec says 40px, but at 360–420px "for first-years who" orphans "who". The H1 uses `clamp(31px, 9.4vw, 40px)` below 768px, which reaches 40px from ~425px.
- **Staggered lines** are `width: fit-content` with `max-width: calc(100% − offset)`, so the horizontal nudge never causes page overflow. Long H2 lines still wrap naturally on phones.
- **Hero illustration crop:** a single 1440×450 composition with `preserveAspectRatio="xMidYMax slice"`. The frame is 3.2:1 from 768px and 1.6:1 below, which crops to the axis, the parabola-hill and the tower. This replaces two separate `viewBox`es. Stroke width is set per breakpoint (3.2 → 1.8 user units), so lines stay ~1.3–1.5px on screen without `vector-effect`, which interferes with the `pathLength` dash animation.
- **Expired Early Bird card** uses grey text instead of reduced opacity, to keep AA contrast.
- **₦ glyph:** Poppins has no ₦, so on the site the browser falls back to the system sans for that one character. The OG image bundles a one-glyph Noto Sans subset (OFL) for it.
- **Featured package card:** a 1.5px ink border and a 6px `--sky` offset shadow, echoing the pills.

## Motion and accessibility

- **Pause state:** a `data-paused` attribute on `<html>`, set by an inline head script before first paint (from localStorage, or `prefers-reduced-motion` when there is no stored choice). CSS uses it to stop every loop and show final states. React reads the same store. If localStorage throws, the state is kept in memory.
- **Lenis smooth scroll** is off while animations are paused, as well as under reduced motion.
- **Reveal animations** use Framer `whileInView`. The headline stagger is pure CSS, so the hero H1 never waits for JS (LCP). `<noscript>` CSS shows everything without JS.
- **Framer `domMax`** (needed for the shared-layout step card and builder tiles) is lazy-loaded through `LazyMotion` and stays out of the critical bundle. First-load JS for `/` is **165 kB** gzipped (budget 180 kB).
- **Provocation fill:** CSS `animation-timeline: view()` where supported, otherwise a Framer `useScroll`-driven `background-position`. Paused or reduced motion shows the fully filled text.

## Dependencies

No new runtime dependencies. Removed `three`, `@react-three/fiber` and `@types/three`. `sharp` and `playwright` remain devDependencies, used only by `scripts/`.

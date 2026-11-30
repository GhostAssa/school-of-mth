# DECISIONS.md: School of MTH v2

Judgement calls made while building the v2 minimal redesign, recorded per `CLAUDE.md`.

## Photos (added 19 Nov 2026)

- **Portrait:** the original `IMG_5841.HEIC` was decoded with ffmpeg (sharp has no HEVC decoder) at the full 3024×4032 and saved as `assets-input/tutor.jpg`. The later WhatsApp copy (`IMG-20260904-WA0029.jpg`, 756×1008) is the same shot but heavily compressed, so the HEIC decode is used. The 4:5 crop is anchored to the top to keep headroom. The 56px avatar is a separate head-and-shoulders crop so the face reads at that size.
- **Class photos** come from two sessions, 26 Apr 2026 and 12 Jun 2026 (dates from the camera filenames):
  - `class-1` = 20260612_103811 (packed lecture theatre, RichProff at the boards): featured card 1 and the provocation background.
  - `class-2` = 20260426_171032 (whiteboard classroom): featured card 2.
  - `class-3`…`class-6` = 20260426_171051, 20260426_174450, 20260612_103855, 20260612_103909.
  - `class-7` and `class-8` are close-up crops of 20260612_103909 (students taking notes) and 20260426_171051 (RichProff working at the whiteboard). The 8160px originals keep them sharp, and they fill all six small cards without repeating a featured photo.
  - `band` = 20260612_103855, shown wide.
- **Colour treatment:** IMAGERY.md's `tint({ r: 246, g: 249, b: 255 })` turns photos near-greyscale in sharp, because tint replaces the colour rather than shifting it. A gentle per-channel `linear` lift and cool shift is used instead.
- **Photo moments beyond the brief**, so the page reads less like a wall of text:
  - a full-width class photo under the intro (21:9 on desktop, 4:3 on phones, cropped towards RichProff), with the caption "A full lecture theatre, June 2026" (date from the file);
  - on desktop, a sticky 4:5 photo beside the Steps list that cross-fades to a different class photo as each step becomes active (decorative, `aria-hidden`).
- The past-class **titles and chips are still placeholders**: the photos show real classes, but RichProff needs to confirm which class each one was.
- Every fallback (graph-paper cards, the RP avatar) still works if a photo is removed. `scripts/photos.mjs` writes `src/content/generated-assets.json`, and components read that manifest.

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

## Brand, MTH103 and flyers (21 Nov 2026)

- **New mark:** the √ tick is replaced by a navy school crest with a sky keyline and a white R (for RichProff) whose leg kicks out in sky. RichProff chose the crest from three options and asked for an R instead of an M. It drives the header, footer, menu, favicon (crest on transparent), touch icons (crest on white), OG image and flyers. Source of truth: `src/components/brand/Mark.tsx`, mirrored in `scripts/brand.mjs`.
- **MTH103 — Vectors and Coordinate Geometry** is confirmed as taught, with **no price yet** (RichProff's choice). It appears as a builder tile marked `priced: false`, in a new FAQ answer, as a note under the package cards and on flyer 3. When it's selected, the message asks for its price and the price line shows "MTH103: price on request". Messages without MTH103 are unchanged word for word. The "More classes" cards for Vectors and Coordinate geometry are now chipped MTH103.
- **RichProff's line** "It's not how far, but how well." replaces the placeholder tutor quote and leads flyer 4.
- **Flyers rebuilt around the real photos:** (1) RichProff at the board with "Struggling with MTH101, MTH102 or MTH103?"; (2) a navy Early Bird price flyer with a 25% OFF sticker and the lecture-theatre photo; (3) three course cards plus his avatar; (4) his portrait with his line and the start date. Dedicated 1080px crops (`public/photos/promo-*.jpg`) come from the originals. Flyer 1 uses `assets-input/flyer-board.jpg`, a whole-figure crop of 20260426_171051. The course topic lines on flyer 3 are placeholders.
- **Hydration fix:** `next.config.ts` now fixes `NEXT_PUBLIC_BUILD_TIME` once in the parent build process. Each build worker used to compute its own `Date.now()`, so the countdown minute could differ between the prerendered HTML and the client bundle (React error #418).
- **Not done yet:** the student reviews from the Google Form. The Google Drive connector was disconnected in this session, so the review cards are still the marked placeholders.

## Less empty space, MTH103 sign-up removed, flyers as files (21 Nov 2026)

- **Empty space filled with photos**, where sections were text on one side and blank on the other:
  - hero: a portrait card with a class close-up and a "Classes start 22 Jan 2027" chip beside the headline (1280px and up only, so the headline keeps its full width on smaller screens);
  - After class: a photo of students taking notes under the paragraph;
  - Why RichProff: a classroom photo beside the word chips;
  - Reviews: a lecture-theatre photo beside the 4.9 score (desktop);
  - FAQ: a classroom photo under the "Ask on WhatsApp" button (desktop);
  - Contact: RichProff mid-calculation at the whiteboard (`public/photos/board.*`, from `assets-input/flyer-board.jpg`) opposite the text.
- **Section padding** tightened from the brief's 88 / 144px to 72 / 104px (mobile / desktop).
- **MTH103 is offered, not signed up for.** It's removed from the package builder and from every "ask for the price" prompt. It stays as information: the FAQ ("Yes. RichProff also teaches MTH103… This session's registration is for MTH101 and MTH102."), a line under the package cards, the MTH103 tags on the Vectors and Coordinate geometry cards, and flyer 3 ("Courses RichProff teaches"). Flyer 1 is back to "MTH101 or MTH102?". The builder and message logic are back to the confirmed two-course version.
- **Flyers are no longer on the site.** The "Share it" section and `public/promo/` are removed. `scripts/export-promo.mjs` now writes `flyers/school-of-mth-flyer-1…4-*.png` in the repo (not deployed as a page section), and copies also live in `Rich/flyers/`. The `/promo` route stays (no-index) only so the flyers can be regenerated.

## Real student reviews (22 Nov 2026)

- Source: the Google Form "Feedback form for RichProff's School of MTH" (CSV export, 6 responses, 19 Nov 2026). All 6 respondents answered "Yes" to publishing their feedback.
- **Overall score is calculated, not typed:** `FORM_RATINGS = [5, 5, 4, 5, 5, 5]` in `site.ts`. The average 4.83 is shown as **4.8**, "from 6 student reviews", with a star breakdown (5★ ×5, 4★ ×1) under the score. The intro rating badge uses the same number and links to the reviews.
- **Five reviews shown**, chosen for clear, quotable wording: Ekwueme Danny, Ebiaku Christian, Taiwo Oladimeji, Ivienagbor Ebenezer and Babalola Francis. Boluwatife Afolabi-Sule's 5★ ("Everything is on point") counts in the score but is too short for a card.
- Quotes are **shortened to the main point with light grammar fixes**, adding nothing they didn't say. The disclaimer says so. Names are given as two names and each card shows the student's department and their own star rating.
- The form's "what needs attention" answers are **not published**. Requests: more graded drills from elementary to harder questions, weekly mocks (Ebiaku Christian), and class frequency and duration (Boluwatife Afolabi-Sule).
- **Overflow fix:** the cards' screen-reader text was absolutely positioned with no positioned ancestor inside the carousel, so it escaped the scroll container and let the page scroll sideways. Carousel slides and review cards are now `relative`.

## Copy from students' own words (22 Nov 2026)

- **Why RichProff** now uses only the feedback form, replacing the invented copy ("Clear. Patient. Built around the exam.", "Explains the why", "Knows the exam", "No question is too basic", and the Patient / Clear / Exam-focused / Friendly / Structured… chips):
  - eyebrow "In his students' words"; headline "Explanatory. Experienced. / Fun." (Ivienagbor Ebenezer: "Very explanatory class, experienced teacher, the classes were really fun");
  - three cards, each a student's statement with their name: "Knows mathematics in depth" (Taiwo Oladimeji), "An expert in what students need" (Ekwueme Danny), "A good place to understand lectures" (Babalola Francis);
  - word chips are the exact words students used: Explanatory, Experienced, Expert, Honest, Fun, Exciting, Interesting, Laid back but challenging, Academic and social. A caption credits the form.
- **"Support that doesn't stop when the class ends" (After class) is removed.** All of it was placeholder and no student mentioned it.
- **Tutor bio:** the placeholder second sentence is replaced by how students describe him ("an expert who knows mathematics in depth, an honest teacher, and someone whose classes are laid back but challenging"). The first sentence states what he teaches (MTH101, MTH102 and MTH103).

## UI/UX audit pass (22 Nov 2026, ui-ux-pro-max priorities)

Scripted audit of the production page at 390px and 1440px: target sizes, accessible names, alt text, image dimensions, heading order, duplicate ids, text under 12px, horizontal scroll and text contrast on solid backgrounds.
- **Fixed, target size (WCAG 2.2 AA, 24px minimum):** arrow links were 14px tall and are now 44px tap areas (`min-h-11`). Carousel dots were 16px wide and are now 28×44 buttons. The intro "Student rating · 6 student reviews" link was 20px tall and is now 24px.
- **Fixed, image dimensions:** the Steps gallery and provocation background images now carry width/height. They're absolutely positioned in fixed boxes, so this is hygiene rather than a layout-shift fix.
- **Already clean:** every control has a name, every image has alt text, one H1 with no skipped heading levels, no duplicate ids, no text under 12px, no sideways scroll, no low-contrast text. The skip link is 1×1px by design until focused.

## RichProff's credentials and real stats (22 Nov 2026)

- **Stats row** (confirmed by RichProff, replacing the 500+ / 20+ / 3 samples): **500+** students taught, **50+** classes run, **5+** years teaching.
- **Credentials list** under the bio in "Your tutor", worded as given:
  - volunteer mathematics tutor at two charity foundations;
  - multiple awards of excellence in mathematics;
  - recognised as one of the Top 100 Africa Future Leaders, 2025;
  - served in the Department of Mathematics, University of Ibadan.
- **Tutor heading** (23 Nov 2026): "Richard Efebe O." in bold ink with "(RichProff)" in blue, which drops to its own line where the column is narrow. "RichProff" stays the name used everywhere else on the site. The structured data lists him as `Richard Efebe O.` with `alternateName: RichProff`.

## Finishing pass: security, responsiveness, functionality, design (28 Nov 2026)

**Security**
- `npm audit` flagged PostCSS ≤8.5.22 (high) bundled inside Next 15.5.29, the latest 15.x. npm's fix was a forced upgrade to Next 16 (breaking). An `overrides` entry pins PostCSS to `^8.5.34` instead: 0 vulnerabilities, no major upgrade. Practical risk was near zero anyway (build-time only, processes the site's own CSS).
- Security headers on every route (`next.config.ts`): a Content-Security-Policy allowing only self-hosted scripts, styles, fonts and images (inline scripts permitted because Next hydration and the pause boot script are inline and a static build can't use nonces; `frame-ancestors 'none'`, `object-src 'none'`, `form-action 'self'`), plus nosniff, `X-Frame-Options: DENY`, a referrer policy, a permissions policy (camera, microphone, location, payment, USB off), COOP and HSTS. `X-Powered-By` stays off. The internal `/promo` route sends `X-Robots-Tag: noindex`.
- The JSON-LD script escapes `<` as `\u003c`, so its content can never close the tag.
- No secrets or env files tracked; every `target="_blank"` link has `rel="noopener"`.

**Functionality**
- Added `robots.txt` (disallows `/promo`, points to the sitemap), `sitemap.xml`, and a branded 404 page ("This page doesn’t add up.") with Back to home and WhatsApp buttons.
- Menu and anchor links landed 88px lower with smooth scrolling on than off, because Lenis added its own offset on top of the CSS `scroll-padding-top`. The Lenis offset is removed, so sections land 96px from the top either way.

**Design / guidelines (web-design-guidelines review)**
- Headings use `text-wrap: balance`; paragraphs, list items and quotes use `text-wrap: pretty`.
- `touch-action: manipulation` (no double-tap zoom delay); tap highlight off (pills and links have their own active/hover states); rubber-band bounce off for mouse/trackpad only.
- The mobile menu has `overscroll-behavior: contain`; carousel dots transition `width, background-color` instead of `all`; brand names in the logo carry `translate="no"`.

**Verified on the production build:** a 33-check suite (headers, routes, CSP violations, console errors, failed requests, every anchor target, images, WhatsApp links, menu open / Escape / link navigation, no sideways scroll at 320×640, 360, 390, 414, 768, 1024, 1280, 1440, 1920 and phone landscape 844×390), the 34 package-builder checks and the accessibility audit all pass.

## Profile update (30 Nov 2026)

- **Bio**, from RichProff's notes, lightly edited: "RichProff holds first-class honours in Mathematics at both Bachelor’s and Master’s level. He has tutored students at every stage, from secondary-school exams to university courses, and his students keep earning distinctions across the board. He’s your man." The previous student-quote sentence moved out of the bio; students' words still lead the Why RichProff section.
- **Credentials:**
  - first-class honours in Mathematics (Bachelor’s and Master’s);
  - assisted with academic and non-academic activities in the Department of Mathematics, University of Ibadan (replaces "served in the department");
  - volunteer mathematics tutor with more than two charity foundations, for children in the diaspora (replaces "two charity foundations");
  - multiple awards of excellence in mathematics;
  - Top 100 Africa Future Leaders, 2025.
- **New "Levels he teaches" tags:** O’Level, A’Level, Cambridge IGCSE (corrected from "IGSCE"), UTME, Direct Entry (DE), University.

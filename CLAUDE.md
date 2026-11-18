# School of MTH — Build Brief for Claude Code (v2: minimal redesign)

You are a senior front-end engineer with a strong eye for editorial, minimal web design. Build (or rebuild) a single-page site for **School of MTH**, the first-year mathematics tutorial brand run by the tutor **RichProff**. The site has two jobs:

1. **Show the track record:** who RichProff is, how many students he has taught, results, reviews and past classes.
2. **Convert:** get students to register for the new session (MTH101 + MTH102, starting 22 January 2027).

Read every file in this folder before writing code:

| File | What it holds |
|---|---|
| `CLAUDE.md` | This file: reference, stack, structure, build order, acceptance criteria, error fallbacks |
| `DESIGN.md` | Design system and the section-by-section layout and motion spec |
| `CONTENT.md` | Every word of copy: confirmed facts and clearly marked placeholders |
| `IMAGERY.md` | Illustration, icons, photos, the three-bar motif and promo screens |
| `DEPLOY.md` | Pre-deploy checks and Vercel deployment, with error fallbacks |

Order of authority if two files disagree: `CONTENT.md` (facts) > `DESIGN.md` > `CLAUDE.md` > `IMAGERY.md`. If something is still ambiguous, choose what's closest to the reference, implement it, and record the call in `DECISIONS.md`.

---

## 0. If a previous build already exists in this repo

An earlier version was built from a brief based on allerstudio.com (a dark hero with a 3D particle-disintegrating portrait). **That direction is replaced.** Before you start:

1. Delete the particle portrait and everything that exists only for it: `ParticlePortrait*`, `points.bin`, `depth.png`, the `scripts/portrait.mjs` pipeline, the glyph atlas, and the `three`, `@react-three/fiber`, `@react-three/drei` and `@imgly/background-removal-node` dependencies.
2. Delete the dark scroll-jack "Wins" section, the oversized glitch type break, and the floating "Get a quote" pill.
3. Keep anything still useful: the content file, the countdown logic, the accordion, the WhatsApp/phone links, the promo-screen export route, the logo, and the Lenis setup.
4. Restyle the rest to this brief. Don't layer the new styles on top of the old ones. Replace the design tokens entirely.
5. Commit the clean-up on its own (`chore: remove v1 particle/dark direction`) before the redesign commits.

---

## 1. The reference

Reference site: **https://www.memedia.de** (a Munich web-design studio's homepage).

Replicate its **minimal editorial concept, layout rhythm, typography, spacing, interaction patterns and micro-details**. Recolour everything to our black/white/blue theme. Do **not** copy its text, logo, illustration artwork, photos, reviews or client names. Write and draw our own versions, as specified in `CONTENT.md` and `IMAGERY.md`.

The things that make the reference feel the way it does (all of them are required):

- **Mostly white, a lot of whitespace.** Light grey panels separate some sections; one section is dark for contrast.
- **A geometric sans throughout** (Poppins-style): big, tight, black headlines whose lines are **staggered**, each line offset slightly left or right of the one above.
- **Two-tone paragraphs:** the first sentence or two in bold black, the rest in mid-grey, in the same paragraph.
- **Small letter-spaced uppercase eyebrows** in the accent colour above every section heading.
- **Pill buttons with an offset coloured shadow:** the outlined nav pill has a solid coloured shadow 4px down and 4px right. The primary CTA is a solid pill with the same offset shadow in a second colour.
- **A recurring three-bar motif:** three short vertical bars in three colours. It's used as an icon inside buttons, as a section divider, and as a small mark next to the hero tagline.
- **A thin pastel line-art illustration in the hero** that draws itself in, with a visible **"Pause animations"** control (accessibility).
- **A dark "provocation" section:** numbered rhetorical questions (`01` `02` `03`). The last one is highlighted, and its heading text **fills in colour as you scroll**.
- **A step list** ("Step 01 … Step 05") with hairline separators. The step currently in view becomes a **filled, coloured card**.
- **An interactive "build your package" module:** the visitor clicks tiles to move them into a selection box, and a **ready-written enquiry message** updates live, with Copy and Send buttons.
- **A rating block:** a huge score, stars, a review count, then a **carousel of review cards** with coloured initial-avatars and dot pagination.
- **A person-first close:** a photo of the tutor and "You talk straight to me."
- **Soft pastel gradient washes** bleeding into some section corners.

Leave out the reference's blog, technology/CMS and "values / sustainability" sections. We don't need them.

---

## 2. Stack

- **Next.js 15 (App Router) + TypeScript.** The site is static, so use `output: 'export'`-compatible patterns.
- **Tailwind CSS v4**, with design tokens as CSS variables (`DESIGN.md §1`).
- **Framer Motion** for reveals, the active step card, module tile movement and the review carousel.
- **Lenis** for smooth scroll.
- Fonts via `next/font/google`: **Poppins** (400, 500, 600, 700) for everything, and **JetBrains Mono** (500) only for small numerals in the step list and the countdown.
- All copy lives in `src/content/site.ts`, typed and generated from `CONTENT.md`. Every placeholder field carries `placeholder: true`.
- No backend. CTAs go to WhatsApp `https://wa.me/2348115806175` (with a prefilled `?text=` where specified) and `tel:+2348115806175`.

Add no other dependencies unless you justify them in `DECISIONS.md`.

---

## 3. Project structure

```
/
├─ assets-input/                 ← RichProff's raw photos (see IMAGERY.md §0)
├─ public/
│  ├─ brand/                     logo, mark, favicon, og image, avatar
│  ├─ illustration/              hero line-art SVG
│  ├─ photos/                    processed tutor + class photos
│  └─ promo/                     exported promo screens (PNG)
├─ scripts/                      photos.mjs, export-promo.mjs
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  ├─ promo/page.tsx          promo-screen renderer
│  │  └─ opengraph-image.tsx
│  ├─ components/
│  │  ├─ layout/    Header, MobileMenu, Footer, PauseAnimationsToggle
│  │  ├─ sections/  Hero, Intro, Provocation, Steps, PackageBuilder, AfterClass,
│  │  │             WhyRichProff, Reviews, Tutor, PastClasses, Packages, PromoShowcase, FAQ, Contact
│  │  ├─ ui/        PillButton, Eyebrow, TwoToneText, ThreeBars, Card, Chip, StatCounter,
│  │  │             Accordion, Stars, InitialAvatar, Carousel, Countdown
│  │  ├─ illustration/ HeroLineArt
│  │  └─ brand/     Logo, Mark
│  ├─ content/site.ts
│  ├─ lib/          countdown.ts, enquiry.ts, useReducedMotion.ts, animationsPaused.ts
│  └─ styles/globals.css
├─ DECISIONS.md
└─ README.md
```

---

## 4. Build order

Commit after each step:

1. (If v1 exists) clean-up per §0.
2. Tokens, fonts, `globals.css`, Lenis, and a global "animations paused" context (persisted in `localStorage`, wrapped in try/catch, defaulting to the `prefers-reduced-motion` value).
3. Content layer (`site.ts`) from `CONTENT.md`.
4. UI primitives: PillButton (both variants, with offset shadow), Eyebrow, TwoToneText, ThreeBars, Card, Chip, Stars, InitialAvatar, Accordion, Countdown.
5. Header + mobile menu.
6. Hero with the line-art illustration (`IMAGERY.md §2`) and the pause control.
7. The remaining sections, in page order (`DESIGN.md §3`).
8. The package builder logic (`lib/enquiry.ts`): selection → price → message → WhatsApp link.
9. Promo screens + export script.
10. Responsive pass at 360, 390, 768, 1024, 1280, 1440 and 1920px.
11. Performance + accessibility pass.
12. Deploy (`DEPLOY.md`).

---

## 5. Acceptance criteria

**Fidelity**
- Viewed side by side with memedia.de, the whitespace, type scale, staggered headlines, two-tone paragraphs, eyebrows, offset-shadow pills, three-bar motif, step-highlight behaviour, package builder and rating carousel read as the same design language, in blue.
- Nothing from the v1 dark/particle direction remains.
- No colour outside the tokens in `DESIGN.md`. No orange, red, green, purple or yellow.

**Content**
- Every confirmed fact in `CONTENT.md` appears exactly as written.
- "RichProff" is always one word, with a capital R and a capital P. Prices use ₦.

**Package builder**
- Prices are always computed from `site.ts`, never hard-coded in the component.
- Before 25 Dec 2026 23:59 WAT it uses Early Bird prices; after that, Normal prices. The message text updates to match.
- Selecting both courses shows the bundle price (₦15,000 early / ₦20,000 normal). Selecting one course shows the per-course price (₦7,500 early / ₦10,000 normal).
- "Send on WhatsApp" opens `wa.me` with the message URL-encoded.

**Performance** — Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. The total JS for `/` should stay under 180 kB gzipped.

**Accessibility**
- The "Pause animations" toggle stops every looping or scroll-driven animation: the illustration draw, the text fill, the carousel autoplay and the bar shimmer.
- `prefers-reduced-motion` starts the page paused.
- Full keyboard support for the package builder (tiles are buttons; Enter/Space moves a tile; changes are announced via an `aria-live="polite"` region).
- Visible focus ring: 2px `--blue` with a 2px offset.
- AA contrast everywhere. Grey body text must still pass on white (see the tokens).

**Robustness** — no console errors in production; the build passes with placeholders present and prints a table of the remaining placeholders.

---

## 6. Error fallbacks

| Problem | What to do |
|---|---|
| `assets-input/` has no tutor photo | Use a neutral placeholder: a light-grey rounded rectangle with a centred `InitialAvatar` "RP" and the three-bar mark. Keep the same aspect ratio and slots so the real photo drops in later. Log it in `DECISIONS.md`. |
| Class/result photos missing | Use the placeholder card from `IMAGERY.md §4`. |
| The SVG stroke-draw animation stutters on low-end mobile | Animate `stroke-dashoffset` with CSS only (no JS per frame). If it still stutters, render the illustration fully drawn with a single fade-in. |
| Scroll-driven text fill isn't supported (no `animation-timeline`) | Fall back to a Framer Motion `useScroll` driven gradient. If reduced motion is on, show the fully filled text. |
| `localStorage` throws (private mode) | The paused state falls back to in-memory. Never crash. |
| `navigator.clipboard` unavailable | The Copy button selects the message text and shows "Press Ctrl/Cmd + C". |
| Lighthouse Performance < 90 | Lazy-load below-fold images, inline the hero SVG instead of fetching it, split the carousel and the package builder with `next/dynamic`, and serve AVIF/WebP. Re-test after each step. |
| Vercel build fails | See `DEPLOY.md`. |

---

## 7. Don'ts

- Don't copy memedia.de's text, logo, illustration, photos, reviews, team members or client names.
- Don't invent statistics or reviews and present them as real. Use the marked placeholders.
- Don't use stock-photo people unless they're marked as placeholders.
- No 3D, particles, WebGL, glitch effects or dark hero.
- No backend, auth or analytics.

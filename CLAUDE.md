# School of MTH — Build Brief for Claude Code

You are a senior front-end engineer and creative developer. Build a production-quality, single-page marketing and portfolio site for **School of MTH**, a first-year mathematics tutorial brand run by the tutor **RichProff**. The site has two jobs:

1. **Portfolio / track record.** A history of the tutorial: how many students it has taught, results, wins and accolades. It should feel like a studio's showcase.
2. **Conversion.** Get students to sign up for the new session (MTH101 + MTH102, starting 22 January 2027).

Read every file in this folder before writing code:

| File | What it holds |
|---|---|
| `CLAUDE.md` | This file: stack, architecture, build order, acceptance criteria |
| `DESIGN.md` | Design system, layout, section-by-section design, motion and effects |
| `CONTENT.md` | Every word of copy, with confirmed facts and placeholders |
| `IMAGERY.md` | Every image and graphic: what it is, where it comes from, how it's processed |
| `DEPLOY.md` | Build verification and Vercel deployment steps, with error fallbacks |

If anything in these files conflicts, the order of authority is: `CONTENT.md` (facts) > `DESIGN.md` > `CLAUDE.md` > `IMAGERY.md`. If something is still ambiguous, choose the option closest to the reference site (see below), implement it, and list the decision in `DECISIONS.md` at the repo root.

---

## 1. The reference

Structural and interaction reference: **https://www.allerstudio.com** (a product-design studio's one-pager).

Replicate its **concept, layout rhythm, typography feel, interaction patterns and effects**. Do not copy its brand, copy, logo, client work or images. Its signature moves, all of which this site needs:

- A floating, pill-shaped nav bar with a small live status strip under it (theirs shows two city clocks and a red "Fully booked" dot)
- A dark hero with huge, tight display type and a **3D head/bust disintegrating into particles** on scroll and idle
- A text-scramble / glitch treatment on key words
- Section headings in very large, tight, high-contrast type
- A "Selected work" portfolio of case-study cards with tag chips and client quotes
- A full-bleed oversized type break ("MORE / THAN A / VISUAL / LAYER") that animates line by line
- Numbered service and process steps (`01.` `02.` …) in a monospace accent
- An FAQ accordion
- A closing booking CTA, plus a floating WhatsApp button and a floating "Get a quote" pill (bottom right)

Their palette is black, white and lime green. **Ours is black, white and electric blue** (exact tokens in `DESIGN.md`). Every place they use lime, we use electric blue.

---

## 2. Stack

- **Next.js 15 (App Router) + TypeScript**, static export friendly
- **Tailwind CSS v4** for styling, with design tokens as CSS variables (see `DESIGN.md`)
- **Framer Motion** for section reveals, the oversized type break, and the accordion
- **Three.js via `@react-three/fiber` + `@react-three/drei`** for the hero particle portrait
- **Lenis** for smooth scrolling
- Fonts via `next/font`: **Space Grotesk** (display), **Inter** (body), **JetBrains Mono** (labels and numbers)
- No CMS. All copy lives in one typed file, `src/content/site.ts`, generated from `CONTENT.md`, so RichProff's real numbers and quotes can be swapped in by editing a single file.
- No backend. CTAs link to WhatsApp (`https://wa.me/2348115806175`) and phone (`tel:+2348115806175`).

Install only what's listed. If you need any other dependency, justify it in `DECISIONS.md`.

---

## 3. Project structure

```
/
├─ assets-input/              ← RichProff's raw photos and images go here (see IMAGERY.md)
├─ public/
│  ├─ brand/                  ← logo.svg, mark.svg, favicon, og-image.png
│  ├─ portrait/               ← processed hero portrait (cutout PNG + depth map)
│  ├─ results/                ← student / win / accolade photos (processed)
│  └─ promo/                  ← exported promo screens (PNG)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx             ← the one-pager
│  │  └─ promo/page.tsx       ← promo-screen renderer (see IMAGERY.md §5)
│  ├─ components/
│  │  ├─ nav/                 FloatingNav, StatusStrip, MobileMenu
│  │  ├─ hero/                Hero, ParticlePortrait (r3f), ScrambleText
│  │  ├─ sections/            Problem, Courses, Track Record, Wins, BigType, Process, Pricing, Promo Showcase, FAQ, Closing CTA
│  │  ├─ ui/                  Button, Chip, Card, StatCounter, Accordion, SectionHeading, FloatingActions
│  │  └─ brand/               Logo, Mark
│  ├─ content/site.ts         ← ALL copy, typed
│  ├─ lib/                    countdown.ts, scramble.ts, useReducedMotion.ts
│  └─ styles/globals.css      ← tokens + Tailwind
├─ DECISIONS.md
└─ README.md
```

---

## 4. Build order

Work in this order and commit after each step with a clear message:

1. **Scaffold.** Next.js + TS + Tailwind, fonts, design tokens in `globals.css`, Lenis provider.
2. **Content layer.** Transcribe `CONTENT.md` into `src/content/site.ts` with types. Mark every placeholder with `placeholder: true` so the UI can show a small dev-only badge on unconfirmed content (hidden in production builds).
3. **Brand.** Build the logo and mark as SVG components per `IMAGERY.md §1`. Generate the favicon and OG image.
4. **Nav + status strip.** Include the live Early Bird countdown.
5. **Hero.** Static layout first, then the particle portrait (`IMAGERY.md §2`), then scramble text.
6. **The remaining sections, in page order**, each with its reveal animation.
7. **Promo showcase + `/promo` export route** (`IMAGERY.md §5`).
8. **Responsive pass** at 360, 390, 768, 1024, 1280, 1440 and 1920px.
9. **Performance and accessibility pass** (targets below).
10. **Deploy** per `DEPLOY.md`.

---

## 5. Acceptance criteria

The build is done when all of these are true:

**Fidelity**
- Side by side with allerstudio.com, the section order, type scale, spacing rhythm, nav behaviour and effects read as the same family, recoloured to black/white/electric blue.
- No lime, green or yellow anywhere.

**Content**
- Every confirmed fact in `CONTENT.md` appears exactly as written: prices, dates, phone number, course codes, tutor name.
- "RichProff" is always one word, with a capital R and a capital P. Prices use the ₦ symbol.

**Effects**
- The hero portrait disintegrates into particles. Electric-blue particles, with roughly 1 in 20 rendered as maths glyphs (π ∑ √ ∞ × ÷ ∫ Δ).
- Particles react to the cursor (repel within a radius) and dissolve further as the user scrolls past the hero.
- The scramble/glitch text runs on the hero headline's two course codes and on the big type break.

**Performance**
- Lighthouse on mobile: Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- The particle canvas pauses when off-screen (IntersectionObserver) and when the tab is hidden.
- Particle count scales with device: about 18k on desktop, about 6k on mobile, about 3k when `navigator.hardwareConcurrency` ≤ 4.

**Accessibility**
- `prefers-reduced-motion`: no particle animation (render a static, dithered dot-portrait instead), no scramble, no parallax. Reveals become simple fades.
- All interactive elements are keyboard reachable with a visible focus ring in electric blue.
- Colour contrast is WCAG AA or better throughout.
- The particle canvas is `aria-hidden`, and the portrait has a visually hidden text alternative.

**Robustness**
- No console errors or warnings in production.
- If WebGL is unavailable, fall back to a 2D-canvas particle version (see Error fallbacks), then to a static image.

---

## 6. Error fallbacks

Handle these without asking:

| Problem | What to do |
|---|---|
| `assets-input/` is empty or the portrait is missing | Generate a neutral placeholder bust (a smooth 3D head-and-shoulders silhouette, no face) as the particle source. Keep the pipeline identical so the real photo drops in later. Log it in `DECISIONS.md`. |
| The portrait background-removal step fails | Use the photo as-is, apply a radial alpha mask (centre opaque, edges transparent), and continue. Log it. |
| WebGL context fails or is lost | Swap `ParticlePortrait` for `ParticlePortrait2D` (canvas 2D, same sampling logic, about 4k particles). If canvas also fails, show `public/portrait/static.png`. |
| r3f / three versions conflict with React 19 | Pin to the latest mutually compatible versions and note them in `DECISIONS.md`. Do not downgrade React. |
| A Google font fails to load in build | `next/font` self-hosts fonts. If a fetch still fails, fall back to the system stack defined in `DESIGN.md`. |
| Lighthouse Performance < 85 on mobile | In this order: lower the mobile particle count, defer the r3f bundle with `next/dynamic` (`ssr: false`), lazy-load below-fold images, shrink images to AVIF/WebP. Re-test after each step. |
| A placeholder value would ship to production | The build should pass, but print a console table at build time listing every remaining placeholder field, so they're obvious. |
| The Vercel build fails | See `DEPLOY.md`. |

---

## 7. Don'ts

- Don't copy allerstudio.com's text, logo, client names, testimonials or images.
- Don't invent statistics, testimonials or accolades and present them as real. Use the clearly marked placeholders from `CONTENT.md`.
- Don't add a backend, database, auth or analytics unless asked.
- Don't use stock-photo people for "students" without marking them as placeholders.
- Don't introduce any colour outside the tokens in `DESIGN.md`.

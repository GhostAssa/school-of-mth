# IMAGERY.md — School of MTH (v2)

Every visual asset, where it comes from, and how to make or process it. **Nothing in this file is 3D, particle-based or dark-themed.** The visual language is thin line art, clean photography and the three-bar motif.

## 0. Inputs

RichProff's raw files go in `assets-input/`. Any missing file triggers that asset's fallback (`CLAUDE.md §6`).

| File | Use |
|---|---|
| `tutor.jpg` | Tutor section photo and contact person row. Waist-up or chest-up, natural light, plain or blurred background, at least 1600px tall. |
| `class-1.jpg` … `class-8.jpg` | Past-classes cards (1 and 2 are the featured cards), plus the optional provocation background |
| `review-*.jpg` | Optional reviewer photos. If missing, use initial avatars (preferred; it matches the reference). |

Write `scripts/photos.mjs` (using `sharp`):
- `tutor.jpg` → `public/photos/tutor.{avif,webp,jpg}` at 4:5, 1200×1500, `position: 'attention'`. Also export a 112px circle crop → `public/brand/avatar.png`.
- `class-N.jpg` → 16:10 at 1600w (cards 1–2) and 4:3 at 800w (the rest), in AVIF, WebP and JPG.
- **Colour treatment:** keep photos natural. Lift the shadows slightly and add a subtle cool white balance (`.modulate({ saturation: 0.95 }).tint({ r: 246, g: 249, b: 255 })` at low strength) so they sit well next to the blue. No duotone, no heavy filters.
- Strip EXIF and keep each file under 220 kB.

---

## 1. Logo and mark

Keep the v1 mark and rebuild the wordmark for the new type.

**Mark (updated Nov 2026, replaces the √ tick):** a navy school crest with a thin `--sky` keyline inside, holding a white R (for RichProff) whose leg kicks out in `--sky`. Round caps and joins.
Geometry (viewBox 0 0 100 100): shield `M50 4 L90 16 V48 C90 72 72 88 50 96 C28 88 10 72 10 48 V16 Z`; R `M37 71 V31 H51.5 A11.5 11.5 0 0 1 51.5 54 H37` + leg `M50 54 L65 71`, stroke 9. Source of truth: `src/components/brand/Mark.tsx`.

**Wordmark:** "School of" in Poppins 400, `--grey`, 0.55× the size, above "MTH" in Poppins 600, `--ink`. The mark sits to the left, as tall as both lines.

**Files:** `logo.svg`, `mark.svg`, `favicon.svg` (the mark in `--blue` on white, with a 1px `--line` rounded square), `apple-touch-icon.png` (180), `icon-512.png`.

**OG image** (`app/opengraph-image.tsx`, 1200×630): white background with a pastel wash from the bottom-right. Staggered two-line headline "MTH101 & MTH102 / made clear." in Poppins 600 `--ink`, the eyebrow "SCHOOL OF MTH · RICHPROFF" in `--blue`, the three-bar mark, and "Early Bird ₦15,000 · ends 25 Dec 2026" in `--grey`.

---

## 2. Hero line-art illustration (the signature visual)

This is our counterpart to the reference's pastel line drawing of the Munich skyline. **Draw it as original, hand-authored SVG.** Don't trace or reuse the reference artwork.

**Concept:** a calm, wide panorama of a **university campus scene that turns into mathematics.** Left to right:

1. A few soft clouds (open loops), one with a tiny `π` hidden in its outline.
2. A **coordinate grid** fading in from the left, with an **x/y axis** whose **parabola** arcs up and becomes the curve of a hill.
3. A **generic university clock tower** with a pitched roof and a round clock face. Simple shapes only; it should feel like a campus without depicting a specific real building. Next to it, a low **lecture-theatre** block with a row of tall windows.
4. **Trees** drawn as circles on sticks, like the reference, one of them a **right-angle triangle** with a small `θ` arc at its base.
5. A **chalkboard** outline on two legs with a short **sine wave** and `∫ dx` written on it.
6. A **compass** (the drawing tool), open, with a dotted **arc** sweeping from its pencil leg across to the right edge.
7. Small floating symbols scattered sparsely in the sky: `√`, `Σ`, `Δ`, `÷`.
8. A ground line running the full width, with a few blades of grass as short ticks.

**Style rules:**
- **Stroke only, no fills.** 1.5px stroke at a 1440px-wide render, round caps and joins, `vector-effect: non-scaling-stroke`.
- Stroke colours are spread across the blue range so it reads as pastel, not flat: `--sky` (most strokes), `--blue-bright` (the axis, parabola and clock hands), `--navy` at 60% (the ground and tower outline), and `--sky` at 50% for the clouds. No fills anywhere, including the clouds.
- The composition is about 3.2:1 on desktop. On mobile, use a cropped 1.6:1 variant centred on the tower + parabola (provide two `viewBox`es, or two `<symbol>`s).
- Generous empty space at the top. The illustration sits low in the hero, like the reference.

**Animation:**
- On load, every path draws itself in using `stroke-dasharray`/`stroke-dashoffset` (CSS keyframes), grouped and staggered left to right over 2.4s total.
- Idle loops (CSS only): the sine wave on the chalkboard redraws every 6s, the compass's pencil leg swings ±3° every 5s, the clock's minute hand rotates once every 60s, and the floating symbols bob ±4px.
- Paused or reduced motion: render fully drawn, with no loops.
- Inline the SVG in the Hero component (no network request) and keep it under 25 kB.

---

## 3. Provocation background (optional)

If `class-1.jpg` exists, use it as a full-bleed background for the dark provocation section, at 20% opacity, blurred 12px, and greyscale under a `--night` → transparent gradient. If not, use the plain `--night` background with the `--navy` radial glow only.

---

## 4. Photo placeholders

When a class photo is missing, render this card instead (as a component, not an image): `--panel` fill, a faint 24px graph-paper grid in `--line`, a single large line-art maths glyph (`∫`, `Δ` or `√`, rotating per card) in `--sky` at 1.5px stroke, and a small chip `PHOTO COMING SOON`. Mark it `placeholder: true`.

When the tutor photo is missing: a `--panel` rounded rectangle at 4:5 with a centred 120px InitialAvatar "RP" and the three-bar mark beneath it.

---

## 5. Icons

Hand-draw these as SVGs on a 24px grid, scaled to 40px in cards. Each uses two tones: a 1.5px main stroke in `--ink`, plus one small accent shape in `--blue-bright`, like the reference's single-colour accent on its value icons. Round caps. No icon library.

- **Explains the why:** a lightbulb whose filament is a small `?` (accent: the `?`)
- **Knows the exam:** an exam sheet with three lines and a tick (accent: the tick)
- **No question is too basic:** a raised hand with a small speech bubble (accent: the bubble)
- **UI:** the long arrow `⟶`, short arrow `→`, plus/close, pause and play (two bars / triangle), a 16px star, the WhatsApp glyph, phone, download, copy, and a check (used for "COPIED").

---

## 6. Three-bar motif

- **Vertical (icon and divider):** three rounded rects, 4px wide with a 3px gap, in `--navy`, `--blue-bright` and `--sky`. Icon height 16px; divider height 32px.
- **Horizontal (tagline mark):** three stacked rounded bars, 4px tall with a 3px gap, widths 40px / 32px / 24px, in the same colours top to bottom.
- One `ThreeBars` component with `orientation` and `size` props, plus an `animated` prop for the equaliser pulse inside buttons.

---

## 7. Promo screens (Play-Store-style panels)

Four 1080×1920 panels for WhatsApp status and Instagram stories, **restyled to the minimal look**. They're built as React components in `src/app/promo/page.tsx` (`?panel=1..4`), exported to `flyers/school-of-mth-flyer-N-*.png` by `scripts/export-promo.mjs` (Playwright, local only). Since Nov 2026 they are files for RichProff to share and are no longer shown on the site.

**Shared style:** a white background with a pastel wash from one corner; the logo at the top-left; an uppercase eyebrow in `--blue`; a big staggered Poppins 600 headline (about 120px) in `--ink`, with one key phrase in `--blue`; the three-bar mark; a solid pill with an offset `--navy` shadow at the bottom; and the footer line "0811 580 6175" in `--grey`.

| # | Eyebrow | Headline (staggered) | Supporting element | Pill |
|---|---|---|---|---|
| 1 | `2026/2027 SESSION` | `Struggling with / MTH101 or / MTH102?` | A cropped slice of the hero line-art (parabola + tower) | `THERE'S STILL TIME` |
| 2 | `EARLY BIRD` | `25% off. / Both courses.` | Large `₦15,000`, with `₦20,000` struck through above it in `--grey` | `ENDS 25 DEC 2026` |
| 3 | `WHAT YOU'LL LEARN` | `Algebra. / Trig. / Calculus.` | Six `--ice` chips: Indices · Logarithms · Trig identities · Limits · Differentiation · Integration **(PLACEHOLDER topics)** | `TAUGHT BY RICHPROFF` |
| 4 | `CLASSES START` | `22 January / 2027.` | A calendar tile (white card, 1.5px ink border, sky offset shadow) showing `22` large and `JAN` above it | `TALK TO RICHPROFF` |

Commit the generated PNGs to the repo, because the export doesn't run on Vercel.

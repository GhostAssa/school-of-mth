# IMAGERY.md — School of MTH

Every visual asset: what it is, where it comes from, and how to process it. Raw inputs go in `assets-input/`, and processed outputs go in `public/`. Write the processing as Node scripts in `scripts/` so they can be re-run whenever RichProff swaps in new photos (`npm run assets`).

## 0. Input conventions

RichProff will drop files into `assets-input/` with these names. Any missing file triggers that asset's fallback.

| File | What it is |
|---|---|
| `portrait.jpg` | A photo of RichProff, chest-up, facing the camera or at a slight angle, plain background preferred, at least 1500px tall |
| `avatar.jpg` | A small headshot for the CTA pill (can be the same photo; the script crops it) |
| `win-1.jpg`, `win-2.jpg`, `win-3.jpg` | Photos for the Wins cards: students, class sessions, results, events |
| `class-*.jpg` | Optional extra classroom/session photos |
| `accolade-*.png` | Optional logos or certificates for the accolades strip |

---

## 1. Logo and mark

Build both as hand-written SVG React components plus static `.svg` files in `public/brand/`.

**Mark:** a radical sign `√` drawn as one continuous stroke that doubles as a check mark: a short downstroke, a long upstroke, then a horizontal overbar. Stroke only, round caps and joins, stroke width 12% of the mark's height. Colour `--blue`. It reads as both "maths" and "you got it right."

Reference geometry (viewBox 0 0 100 100): `M14 58 L30 80 L58 16 L90 16`.

**Wordmark:** `School of` in Inter 500, `--grey`, sitting above `MTH` in Space Grotesk 700, tight tracking, white on dark or black on light. The mark sits left of the two lines and is as tall as both together.

**Variants:** `logo-dark.svg` (white wordmark), `logo-light.svg` (black wordmark), `mark.svg`, `favicon.svg` (the mark in blue on an `--ink` rounded square), `apple-touch-icon.png` (180px), `icon-512.png`.

**OG image** (`og-image.png`, 1200×630): `--ink` background, the mark large on the left, and on the right "MTH101 & MTH102" in Space Grotesk 700 white, then "Early Bird ₦15,000 · ends 25 Dec 2026" in mono `--blue-soft`. Render it with `next/og` (`app/opengraph-image.tsx`).

---

## 2. Hero particle portrait (the signature effect)

**Goal:** RichProff's portrait made of thousands of particles. The figure looks solid in the centre and **disintegrates** at its right and top edges, with particles drifting away like dust, the way the head does on allerstudio.com. Particles are dark (`--ink`) where the figure is solid, shifting to `--blue` as they drift off. About 1 in 20 particles is a maths glyph instead of a dot.

### 2.1 Preprocessing (`scripts/portrait.mjs`)

1. Load `assets-input/portrait.jpg`.
2. **Remove the background** with `@imgly/background-removal-node`. Output `public/portrait/cutout.png` with alpha.
3. Convert to greyscale and boost contrast (`sharp`: `.greyscale().normalise().linear(1.2, -10)`).
4. **Pseudo-depth map:** combine luminance with a radial falloff from the face centre. Gaussian-blur it (σ ≈ 8), then save `public/portrait/depth.png`. This gives the particles a believable 3D bulge without a depth model.
5. **Sample points:** on a grid sized to hit the target particle count, keep pixels where alpha > 0.5. Store each point's `x, y` (normalised -1..1), `depth`, `luminance`, and `edgeDistance` (distance to the nearest transparent pixel, normalised). Write these as a compact `Float32Array` binary file, `public/portrait/points.bin`, with a small JSON header for the count.
6. Also export `public/portrait/static.png`: a dithered blue-on-paper dot version, for reduced-motion mode and the final fallback.
7. Crop and export `public/brand/avatar.png` (96px circle) from `avatar.jpg`, or from `portrait.jpg` if it's missing.

### 2.2 Rendering (`ParticlePortrait.tsx`, r3f)

- A single `THREE.Points` with a custom `ShaderMaterial`. Load `points.bin` into a `BufferGeometry` with attributes `aBase` (vec3: x, y, depth×0.35), `aLum`, `aEdge`, `aSeed`, `aGlyph` (0/1).
- **Vertex shader:**
  - Base position = `aBase`, plus a gentle idle wobble: `sin(uTime*0.6 + aSeed*6.28) * 0.004`.
  - **Dissolve amount** per particle = `smoothstep(uDissolve - 0.25, uDissolve, aEdge * 0.6 + rightBias + topBias + noise)`, where `rightBias` grows toward +x and `topBias` toward +y. This makes the right shoulder and top of the head go first.
  - Dissolved particles drift outward along a curl-noise direction, slightly up and to the right, scaled by the dissolve amount, up to about 0.6 units.
  - **Cursor repel:** within radius 0.18 of `uMouse` (projected), push the particle away, eased by distance.
  - Point size = `mix(1.6, 2.6, aLum) * uPixelRatio`, shrinking as it dissolves.
- **Fragment shader:**
  - Round soft dot (discard outside radius 0.5, soft edge).
  - Colour = `mix(uInk, uBlue, dissolveAmount)`, with alpha fading out as dissolve approaches 1.
  - Glyph particles: sample a small texture atlas of `π ∑ √ ∞ × ÷ ∫ Δ`, generated at runtime on a 2D canvas in JetBrains Mono. Pick the cell by `aSeed`. Glyph particles render 4× larger.
- **Uniform drivers:**
  - `uDissolve` idles around 0.35 with a slow breathing loop (0.3 ↔ 0.42 over 6s).
  - On scroll, map hero scroll progress 0 → 1 to `uDissolve` 0.35 → 1.0, so the portrait fully blows away as the user leaves the hero.
  - `uMouse` is lerped toward the cursor (factor 0.08).
- Camera: orthographic, with a slight 3D parallax: tilt the points group ±4° following the cursor.
- **Budgets:** about 18k points on desktop, about 6k on mobile, about 3k on low-end devices. DPR capped at 1.75.
- Pause the render loop (`frameloop="demand"`) when off-screen or the tab is hidden.

### 2.3 Fallbacks
- No WebGL → `ParticlePortrait2D.tsx`: the same `points.bin` drawn on a canvas 2D with the same dissolve logic in JS, about 4k points.
- No canvas, or reduced motion → `<Image src="/portrait/static.png">`.
- No `portrait.jpg` → generate a placeholder bust: render a smooth head-and-shoulders silhouette (ellipse head, neck, rounded trapezoid shoulders) to an offscreen canvas in `scripts/portrait.mjs`, then run it through the same pipeline from step 3.

---

## 3. Wins and portfolio images

`scripts/wins.mjs`:
- For each `win-*.jpg`, crop to 16:10 (attention-based, `sharp` `position: 'attention'`), resize to 1600px wide, and export AVIF + WebP + JPG.
- Apply a subtle **blue duotone** treatment so all photos feel like one family: shadows `#05070D`, highlights `#A9C8FF`, blended at 35% over the original colour. (On hover the card fades the duotone off to show the true colour.)
- If a `win-*.jpg` is missing, generate a placeholder card image: an `--ink-2` fill, a faint grid-paper pattern, a large maths glyph in `--blue` at 20% opacity, and the text "Photo coming soon" in mono. Mark it `placeholder: true`.

---

## 4. Icons

Draw the custom line icons by hand as SVGs, 24px grid, 1.5px stroke, round caps, `currentColor`:
- Problem: a closed book with a question mark, a clock with a lightning bolt, a speech bubble with a question mark, a downward-trending line
- Courses: x², ∫, a stack of papers with a tick, a chat bubble
- UI: chevron `»`, plus/close, WhatsApp glyph, phone, download arrow

Don't use an icon library. The hand-drawn set keeps the look consistent with the reference's sparse line work.

---

## 5. Promo screens (Play Store screenshot style)

Four tall promotional panels, styled like the feature screenshots on an app-store listing: a bold caption at the top and a supporting visual below. Used in two places:
1. On the site, inside phone frames, in the Promo showcase section.
2. As downloadable PNGs for WhatsApp status and Instagram stories.

**Build them as real React components** in `src/app/promo/page.tsx`. Each panel is a fixed 1080×1920 element. Add `scripts/export-promo.mjs`, which uses Playwright to open `/promo?panel=N`, screenshot each panel at 1080×1920, and save it to `public/promo/panel-N.png`. Run it as part of `npm run assets` against a local `next start`.

**Shared panel style:** an `--ink` background with a faint blue grid-paper texture; the logo at the top (small); a large caption (Space Grotesk 700, about 96px, white, key words in `--blue`); a visual block in the middle; and a small footer with `Enquiries · 0811 580 6175`.

| # | Caption | Visual | Small line |
|---|---|---|---|
| 1 | `Struggling with MTH101 or MTH102?` | A particle-dot version of the portrait (use `static.png`) with maths glyphs floating off it | `There's still time.` |
| 2 | `25% off. Both courses.` | A huge `₦15,000` with `₦20,000` struck through above it | `Early Bird ends 25 Dec 2026` |
| 3 | `Algebra. Trig. Calculus.` | A 2×3 grid of topic chips (from the Courses topic lists) | `Taught by RichProff` |
| 4 | `Classes start 22 Jan 2027.` | A calendar-style date tile with "22 JAN" large, and an "Enroll now" pill under it | `WhatsApp 0811 580 6175` |

Phone frame on the site: draw it as a CSS/SVG mockup (rounded 48px corners, a thin `--ink-3` bezel, a notch). Don't use a branded device image.

---

## 6. Textures and patterns

- **Grid paper:** an SVG pattern of 32px cells with 1px lines at `rgba(47,123,255,0.06)`. Use it on dark sections behind the stats and on the promo panels.
- **Noise:** a 2% film-grain overlay (a static PNG, 128px tile) over the whole page to take the edge off the flat colour, as on the reference.
- **Glow:** a single soft radial glow behind the Early Bird pricing card, `--blue` at 15% opacity.

# DESIGN.md — School of MTH

The look is allerstudio.com's: dark, precise, editorial, technical. The palette shifts from lime to electric blue. This file is the design system plus a section-by-section spec.

---

## 1. Tokens

Define these as CSS variables in `globals.css` and expose them to Tailwind.

### Colour

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#05070D` | Page background (near-black, slightly blue) |
| `--ink-2` | `#0B1020` | Raised surfaces: cards, nav pill, accordion rows |
| `--ink-3` | `#121A33` | Hover surface, borders on dark |
| `--line` | `rgba(255,255,255,0.08)` | Hairlines and dividers |
| `--blue` | `#2F7BFF` | Primary accent: buttons, particles, highlights, focus rings |
| `--blue-bright` | `#5C9BFF` | Hover state of accent, glow core |
| `--blue-soft` | `#A9C8FF` | Secondary accent text on dark |
| `--paper` | `#F4F6FB` | Light sections (allerstudio alternates dark hero with light content sections) |
| `--paper-2` | `#E6EBF5` | Cards on light sections |
| `--white` | `#FFFFFF` | Primary text on dark |
| `--grey` | `#8A94AD` | Secondary text on dark |
| `--grey-dark` | `#4A5470` | Secondary text on light |
| `--black` | `#0A0A0A` | Primary text on light |

Glow: `0 0 40px rgba(47,123,255,0.35)`. Use only on the primary CTA and the live status dot.

The reference site's hero sits on a light background, with the dark head as the focal point and the nav and CTAs as dark pills. Mirror that rhythm:
- **Hero: `--paper` background** with the dark particle portrait (particles in `--ink`, edges dissolving into `--blue`)
- Problem and Courses: `--paper`
- Track Record + Wins: `--ink` (dark)
- Big type break: `--ink`
- Process + Pricing: `--paper`
- FAQ: `--paper`
- Closing CTA + footer: `--ink`

### Type

| Role | Font | Size (desktop / mobile) | Weight | Tracking | Line-height |
|---|---|---|---|---|---|
| Display XL (hero h1) | Space Grotesk | 104 / 46px | 700 | -0.035em | 0.95 |
| Display L (section h2) | Space Grotesk | 64 / 34px | 700 | -0.03em | 1.0 |
| Big type break | Space Grotesk | 180 / 64px | 700 | -0.04em | 0.88 |
| H3 | Space Grotesk | 24 / 20px | 600 | -0.01em | 1.2 |
| Body L | Inter | 19 / 17px | 400 | 0 | 1.55 |
| Body | Inter | 16 / 15px | 400 | 0 | 1.6 |
| Label / eyebrow | JetBrains Mono | 12 / 11px | 500 | 0.08em, uppercase | 1.4 |
| Step numbers | JetBrains Mono | 14px | 500 | 0.04em | 1 |
| Stats | Space Grotesk | 72 / 48px | 700 | -0.03em | 1 |

Fallback stack: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`, and `ui-monospace, SFMono-Regular, Menlo, monospace` for mono.

A signature move from the reference: in headlines, part of the sentence sits in **grey** and the key words in **black or white**. For example, "Technology can be complex." in grey, then "The experience should not be." in full black. Use this on every section h2 (see `CONTENT.md` for which half is muted).

### Spacing and shape

- 8px base grid. Section padding: 160px top and bottom on desktop, 96px on mobile.
- Content max-width 1280px. Text columns max 640px.
- Radius: pills `999px`, cards `24px`, small chips `999px`, accordion rows `16px`.
- Borders: 1px `--line` on dark, 1px `rgba(10,10,10,0.08)` on light.

---

## 2. Components

**Button / primary:** pill, `--ink` background with white text on light sections, or `--blue` background with white text on dark sections. Height 56px, horizontal padding 28px. It ends with a `»` chevron that slides 4px right on hover. A small circular avatar of RichProff sits at the right inside the pill, like the reference's "Book a call with Bruno".

**Button / secondary:** pill, transparent with a 1px border, same height.

**Chip:** a small pill tag (JetBrains Mono, 11px, uppercase) used on portfolio cards and courses. On light: `--paper-2` background. On dark: `--ink-3` background.

**Card:** `--paper-2` on light or `--ink-2` on dark, 24px radius, 32px padding. Hover: lift 4px and add a 1px `--blue` border at 40% opacity.

**Stat counter:** a large number that counts up from 0 when it scrolls into view (1.6s, ease-out), with a mono label under it.

**Accordion:** full-width rows, question in Inter 18px/500, a `+` icon that rotates to `×`. The panel opens with a height animation.

**Floating actions (bottom right, fixed):** a round WhatsApp button (48px, white background, blue glyph), and next to it a dark "Enroll now" pill. Bottom left: an "EN" language-style toggle is **not** needed, so skip it.

---

## 3. Section-by-section

Order is fixed. Copy is in `CONTENT.md`.

### 3.1 Floating nav + status strip
- A floating pill nav, 16px from the top, centred, max-width 1100px, `--ink` background, white text. Left: the logo (white wordmark, blue mark). Right: a hamburger icon and an "Enroll now »" pill in `--blue`, with an inner gradient sheen sweeping left to right every 4s.
- Directly under it, attached to the pill, a white status strip (`--paper`, rounded bottom corners) with three items spread across it:
  - left: "Ibadan" over a live local clock (WAT, UTC+1), in mono
  - centre: a pulsing blue dot and "Enrolling now"
  - right: "Early Bird" over a live countdown to 25 Dec 2026 00:00 WAT, as `DDd HHh MMm`
  - After the deadline passes, the right item switches to "Session starts" with a countdown to 22 Jan 2027.
- On scroll down past 120px, the strip collapses up into the pill; it returns on scroll up. Use Framer Motion `layout`.
- Mobile: the hamburger opens a full-screen `--ink` menu with large Space Grotesk links that stagger in.

### 3.2 Hero
- Background `--paper`. A top eyebrow line in mono: `Algebra · Trigonometry · Calculus · Exam prep`.
- H1, left-aligned, over two to three lines, with "School of MTH" muted grey and the course codes in black (the exact split is in `CONTENT.md`). The two course codes run the **scramble effect** on load: characters cycle through random maths glyphs and digits for 900ms, then lock in, left to right.
- Sub-copy, then a primary pill CTA with the RichProff avatar and a secondary "View courses »" pill.
- **Particle portrait** fills the lower half on mobile and the right 55% on desktop, overlapping into the next section by about 120px, the way the reference head bleeds downward. Full spec in `IMAGERY.md §2`.

### 3.3 Problem
- Light. A large two-tone h2 with a short intro paragraph under it.
- A 2×2 grid of pain-point cards. Each has a 40px line icon in `--blue` (custom SVG line icons, 1.5px stroke), a title, and one sentence.

### 3.4 Courses
- Light. Mirrors the reference's "Specialized in…" block: a big h2, then a 4-column grid of cards (2 on tablet, 1 on mobile).
- Each card has a chip at the top (course code or category), a title, a description, and a small topic list in mono.
- MTH101 and MTH102 cards are visually primary: `--ink` background, white text, a blue chip, and a subtle animated grid-paper pattern on hover. The other two cards are light.

### 3.5 Track Record (stats)
- Dark (`--ink`). The transition from light to dark is a hard edge, as in the reference.
- An eyebrow and a two-tone h2.
- A row of 4 stat counters separated by vertical hairlines.

### 3.6 Wins (the portfolio)
- Dark. This is the reference's "Selected work" block, adapted.
- A horizontal list of large case-study cards. Desktop: a sticky horizontal scroll-jack driven by vertical scroll. Mobile: a native swipe carousel with snap.
- Each card: a large image area (16:10, rounded 20px) showing a student photo, result screenshot or event photo, a row of tag chips (e.g. `MTH101` `Exam prep` `Cohort 3`), a one-line headline, and a quote block with name and role, like the reference's client quotes.
- Then an "Accolades" strip: a slowly auto-scrolling marquee of recognitions or press mentions in mono, separated by `◆` in `--blue`.

### 3.7 Big type break
- Dark. Four lines of oversized type, one word or phrase per line, centred: `MORE` / `THAN` / `JUST` / `CLASSES`.
- On scroll into view, each line slides up from a mask, staggered 120ms. Then a one-off **glitch**: a 250ms RGB-split jitter (blue and white channel offset ±4px, using `clip-path` slices), then settle.
- Under it, two columns: a short paragraph on the left and a "Book a free consult »" pill on the right.

### 3.8 Process
- Light. A 4-step horizontal layout (vertical on mobile). Each step has a mono number (`01.`), a title, one sentence, and a 1px top border that fills with `--blue` left to right as the step enters the viewport.

### 3.9 Pricing
- Light. Two cards side by side.
- **Early Bird** is the featured card: `--ink` background, white text, a blue "25% OFF" chip, the price large, the per-course price small, the old price `₦20,000` struck through in `--grey`, and a live countdown under the CTA.
- **Normal**: a light card, same structure, no chip.
- Under both, a single centred mono line: `Classes begin 22 January 2027`.

### 3.10 Promo showcase
- Light. Heading and intro, then a row of **4 tall phone-frame screens** (Play Store screenshot style), each a 9:16 promo panel (see `IMAGERY.md §5`). Desktop: a slight fan/tilt arrangement that straightens on hover. Mobile: swipe carousel.
- Each screen has a "Download" icon button that saves that panel as a PNG (served from `public/promo/`), so RichProff can post them to WhatsApp status and Instagram.

### 3.11 FAQ
- Light. Left column: the h2 "Still got questions?", a short line, and a "Message on WhatsApp »" pill. Right column: the accordion.

### 3.12 Closing CTA + footer
- Dark. A huge two-tone h2, a sub-line, a primary blue CTA, and the phone number in mono.
- Footer: logo, nav links, the phone number, a WhatsApp link, and `© 2027 School of MTH`.

---

## 4. Motion rules

- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` everywhere. Durations of 500–800ms for reveals.
- Section reveal: content fades and rises 24px, children staggered 80ms. Triggered once at 20% visibility.
- Lenis smooth scroll at lerp 0.1.
- No motion while `prefers-reduced-motion` is set (see `CLAUDE.md` §5).
- Never animate layout-shifting properties on scroll; use transforms and opacity only.

---

## 5. Breakpoints

`sm 640` · `md 768` · `lg 1024` · `xl 1280` · `2xl 1536`. Design mobile-first. The hero, Wins and Promo sections need the most attention on mobile, so test them at 360px wide.

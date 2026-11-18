# DESIGN.md — School of MTH (v2, minimal)

The design language is memedia.de's: white, airy and editorial, with small, playful details. Every accent becomes a shade of blue. This file covers the tokens, the components, then each section in order.

---

## 1. Tokens

### Colour

| Token | Hex | Use |
|---|---|---|
| `--white` | `#FFFFFF` | Page background |
| `--panel` | `#F4F5F7` | Light-grey section panels (package builder, reviews, footer) |
| `--panel-2` | `#E9ECF1` | Inner containers on grey panels ("Available" box) |
| `--line` | `#E3E6EC` | Hairlines and card borders |
| `--ink` | `#0E0F12` | Headlines, bold lead text, outlines |
| `--grey` | `#5F6675` | Secondary body text (AA on white: 5.9:1) |
| `--grey-light` | `#9AA3B5` | Body text on dark only |
| `--blue` | `#1F5FE0` | Primary accent: eyebrows, links, solid CTA background (white text passes AA), stars |
| `--blue-bright` | `#2F7BFF` | Decorative only: bars, illustration strokes, icons (never small text) |
| `--sky` | `#7FB8FF` | Offset pill shadows, the active step card fill, the highlighted provocation text |
| `--navy` | `#0A1F5C` | Bar 1, primary CTA offset shadow, dark-section gradient |
| `--night` | `#070B18` | Dark "provocation" section background |
| `--ice` | `#EAF2FF` | Pastel washes, avatar fills, chip backgrounds |

**The three-bar motif** is always, left to right: `--navy`, `--blue-bright`, `--sky`.

**Pastel washes** replace the reference's lime/mint gradients. Use a `radial-gradient` of `--ice` (and `--sky` at 25% opacity) bleeding in from one corner of a section, never more than 40% of the section's area.

No colour outside this table.

### Type

Font: **Poppins** for everything. **JetBrains Mono 500** only for step numerals (`01`) and countdown digits.

| Role | Desktop / mobile | Weight | Tracking | Line-height |
|---|---|---|---|---|
| H1 (hero) | 76 / 40px | 600 | -0.025em | 1.05 |
| Hero tagline | 24 / 18px, UPPERCASE | 500 | 0.04em | 1.35 |
| Intro lead | 28 / 21px | 600 (bold part) / 600 grey (rest) | -0.01em | 1.4 |
| H2 | 52 / 32px | 600 | -0.02em | 1.1 |
| H3 | 24 / 20px | 600 | -0.01em | 1.25 |
| Body | 17 / 16px | 400 | 0 | 1.65 |
| Eyebrow | 12px, UPPERCASE | 600 | 0.14em | 1 |
| Button label | 14px, UPPERCASE | 500 | 0.06em | 1 |
| Small / meta | 13px | 400 | 0 | 1.5 |
| Score (reviews) | 112 / 80px | 600 | -0.04em | 1 |
| Stat numbers | 64 / 44px | 600 | -0.03em | 1 |

**Staggered headlines (signature).** H1 and every H2 that spans more than one line are split into lines, and each line is nudged horizontally. Apply `translateX` per line: line 1 `0`, line 2 `+0.35em`, line 3 `+0.08em`, line 4 `+0.25em`. Mobile uses half those values. Render the lines as `display:block` spans and keep the full sentence as one text node for screen readers (`aria-label` on the heading, spans `aria-hidden`).

**Two-tone text (signature).** Lead sentences are in `--ink` and the remainder in `--grey`, in the same paragraph and at the same size and weight. In `CONTENT.md`, `‖` marks where the colour switches.

### Spacing and shape

- 8px grid. Section padding: 144px (desktop) and 88px (mobile), top and bottom.
- Container: max-width 1200px with 24px side padding. Text measure: max 680px.
- Radii: pills `999px`, cards `20px`, containers on grey panels `24px`, photos `24px`.
- Borders: 1px `--line` on cards. 1.5px `--ink` outline on the nav pill and the "Sign me up for" box.

---

## 2. Components

**PillButton / outline (nav):** white fill, 1.5px `--ink` border, height 48px, horizontal padding 22px. It holds a 16px ThreeBars icon, then an uppercase label. **Offset shadow:** `box-shadow: 4px 4px 0 var(--sky)`. Hover: the button moves `translate(2px,2px)` and the shadow shrinks to `2px 2px 0`. Active: `translate(4px,4px)` with no shadow.

**PillButton / solid (primary CTA):** `--blue` fill, white label, no border, height 56px, horizontal padding 28px, ThreeBars icon in white/sky/ice. **Offset shadow:** `4px 4px 0 var(--navy)`. Same hover and press behaviour.

**ThreeBars:** three vertical rounded bars, each 4px wide with 3px gaps, in navy / blue-bright / sky. At icon size (16px tall) inside buttons, they gently pulse like an equaliser (heights 60–100%, 1.4s loop, offset per bar). As a section divider (32px tall, static), they sit bottom-right of the Steps, Reviews and Footer sections.

**Eyebrow:** uppercase, 12px, 600, tracking 0.14em, `--blue`. 20px above the heading.

**Card:** white, 1px `--line` border, radius 20px, padding 28px. No shadow at rest. Hover: border `--sky`.

**Chip:** `--ice` background, `--blue` text, 12px, 500, uppercase, tracking 0.06em, padding 6px 12px, radius 999px.

**InitialAvatar:** a 44px circle with the person's initials in 600 weight. It cycles through fills `--sky` (ink text), `--ice` (blue text) and `--navy` (white text).

**Stars:** five 16px stars in `--blue`.

**Accordion:** rows separated by 1px `--line`, question in 18px/600, a `+` that rotates 45° to `×`, panel height animated over 300ms. The first item is open by default.

**Countdown:** mono digits, `DDd HHh MMm`, updated every 60s. Shows "Early Bird" before the deadline and "Classes start" after it.

**Arrow link:** uppercase, 14px, 500, tracking 0.06em, `--ink`, followed by a long arrow `⟶` that slides 4px right on hover.

---

## 3. Sections (in order)

### 3.1 Header
- White, sticky, with a 1px `--line` bottom border. Height 80px (desktop) and 72px (mobile).
- Left: the logo (40px tall). Right: the outline pill "TALK TO RICHPROFF" (links to WhatsApp), then a hamburger (three 22px lines, 2px stroke).
- It hides on scroll down and slides back on scroll up (after 200px).
- The hamburger opens a full-screen white menu: large H2-size staggered links that fade up with a 60ms stagger, plus the primary CTA and the phone number at the bottom.

### 3.2 Hero
- White.
- **H1**, staggered across 3 lines, left aligned (copy in `CONTENT.md`).
- 36px below: the **tagline** on two uppercase lines. The second line is preceded by a small horizontal three-bar mark (three stacked 4px-tall horizontal bars, 40px wide, in navy/blue-bright/sky), like the reference.
- Below that, full container width, sits the **line-art illustration** (`IMAGERY.md §2`). It draws itself in over 2.4s on load, then idles with tiny loops (a slowly drawing sine wave, a gently swinging compass).
- Bottom-right of the hero: the **Pause animations** control. A small pause icon (two bars) plus the uppercase label "PAUSE ANIMATIONS" / "PLAY ANIMATIONS", in 12px `--grey`.
- No CTA in the hero. Like the reference, the first CTA comes in the next block.

### 3.3 Intro
- White, directly under the hero (no visible break).
- One large two-tone paragraph at intro-lead size.
- Primary CTA "TALK TO RICHPROFF", and beside it (stacked on mobile) a rating badge: the score in 600, a small "Student rating" label, and "★★★★★" in `--blue`.

### 3.4 Provocation (the only dark section)
- `--night` background, with a soft radial glow of `--navy` → transparent from the bottom-right corner. Optionally, a class photo at 20% opacity under a `--night` gradient (`IMAGERY.md §3`).
- Eyebrow (in `--sky` on dark), then a two-tone H2 (white / `--grey-light`).
- Three numbered items, separated by hairlines at `rgba(255,255,255,0.12)`:
  - A number in mono 14px `--grey-light` (`01`, `02`, `03`), then a question at H3 size (white), then an answer in `--grey-light`.
  - **Item 03 is the hero of the section.** Its question is H2 size and starts `--grey-light`, then **fills to `--sky` left to right as it scrolls through the viewport**. Use CSS `animation-timeline: view()` with a `background-clip:text` gradient, falling back per `CLAUDE.md §6`. Its answer is white.
- A closing line under the items, white, 600.

### 3.5 Steps
- White, with a pastel wash bleeding in from the top-right.
- Eyebrow, then a staggered H2.
- A vertical list of 5 steps, max-width 760px. Each step has:
  - a label, `STEP 01` (12px, uppercase, tracking 0.14em, `--grey`; the numeral in mono)
  - a title at H3 size followed by a `→` in `--blue`
  - one sentence in `--grey`
  - a 1px `--line` divider below.
- **Active step:** whichever step crosses the vertical centre of the viewport becomes a card. `--sky` fill, radius 20px, padding 28px, the divider hidden, the label and text in `--ink`, the arrow in `--navy`. The transition takes 300ms (Framer `layout`). Only one step is active at a time.
- After the list: one two-tone line, and ThreeBars bottom-right.

### 3.6 Package builder (the interactive module)
- `--panel` background.
- Eyebrow, H2, and a two-tone paragraph (max 680px).
- A hint line in `--grey`: "Build your package: tap a block to add it."
- **Box A, "AVAILABLE"** (`--panel-2`, radius 24px, padding 20px): an eyebrow label, then a vertical stack of **tiles**. Each tile is a white pill-ish button (radius 18px, height 60px, padding 0 20px) with the label on the left and `⟶` on the right.
- **Box B, "SIGN ME UP FOR"** (white, 1.5px `--ink` border, radius 24px, padding 20px): an eyebrow label and, when empty, a dashed-border placeholder row reading "Nothing picked yet". Tiles moved here show a `×` instead of the arrow.
- Clicking a tile moves it between boxes with a shared-layout animation (Framer `layoutId`, 350ms).
- Below the boxes: the eyebrow **"YOUR MESSAGE, ALREADY WRITTEN"** with a right-aligned **COPY** arrow link. Under it, the generated message in a white card, 18px, italic-free, wrapped in curly quotes. It updates live (see `CONTENT.md` for the templates).
- A price line under the message: "Your price: **₦15,000**" (computed), with the Early Bird countdown beside it in mono.
- Primary CTA: **SEND ON WHATSAPP**, linking to `wa.me/2348115806175?text=<encoded message>`.
- Small grey helper text under it, explaining what happens when they tap.
- Desktop layout: the two boxes side by side, with the message and CTA full-width below. Mobile: stacked.

### 3.7 After class
- White.
- Eyebrow, staggered H2, and a two-tone paragraph.
- Three items in a column, separated by hairlines. Each has an H3 title and one sentence.

### 3.8 Why RichProff
- White, with a pastel wash from the bottom-left.
- Eyebrow, then a staggered H2.
- A 3-column grid of cards (1 column on mobile). Each card has a 40px duotone line icon (`IMAGERY.md §5`), an H3 and one sentence.
- Under the grid: a loose, wrapping cloud of **word chips** (`--ice` chips, varied sizes 13–17px). These are character words like the reference's value words.

### 3.9 Reviews
- `--panel` background.
- An eyebrow, then a staggered H2.
- **Score block:** the score at score size in `--ink`, five stars to its right, and under it "from N student reviews" in `--grey`.
- **Carousel:** white review cards (radius 20px, padding 28px, about 340px wide on desktop, 85vw on mobile, with a peek of the next card). Each card has the quote text in `--ink` at 17px, then a footer row with an InitialAvatar, name (600), "Month Year · Course" in `--grey`, and a `→` on the right.
- Native horizontal scroll with snap, plus **dot pagination** under it (active dot = a 24px-wide black pill, others = 8px `--line` dots). Autoplay advances every 6s and pauses on hover, on focus, and when animations are paused.
- A small disclaimer paragraph in `--grey`, then ThreeBars bottom-right.

### 3.10 Tutor
- White, with a pastel wash from the top-left.
- Desktop: two columns. Left: the RichProff photo (4:5, radius 24px). Right: the content. Mobile: the photo first.
- Over the bottom of the photo: a white caption card overlapping it by 32px, with the name in uppercase 600 and a one-line quote.
- Content: the eyebrow "YOUR TUTOR", the name at H2 size, the role in `--grey`, a bio paragraph, then the arrow link "MESSAGE RICHPROFF".
- Under both columns: a **stats row** of three numbers, separated by vertical hairlines, each with a label under it. Each number counts up once on view (1.4s), unless animations are paused.

### 3.11 Past classes
- White.
- Eyebrow, H2, and one line.
- **Two featured cards** side by side (stacked on mobile): a photo 16:10 radius 20px, the title in H3, and a row of chips.
- Then a "MORE CLASSES" eyebrow with the right-aligned meta "N classes · swipe", followed by a horizontally scrolling row of small cards (photo 4:3 + title + one chip).

### 3.12 Packages
- `--panel` background.
- Eyebrow, staggered H2.
- **Three equal cards** in a row (stacked on mobile). Each card has an eyebrow (`FOR STARTERS` etc.), an H3 title, a paragraph, the price large (stats size, about 44px) where relevant, and an arrow link CTA.
- The Early Bird card shows a `25% OFF` chip top-right, the old price `₦20,000` struck through in `--grey`, and a mono countdown.
- A centred line under the cards: "Classes begin 22 January 2027".

### 3.13 Promo showcase
- White.
- Eyebrow, H2, and one line.
- A row of four phone frames (CSS-drawn: white body, 1.5px `--ink` outline, radius 44px, a 4px `--sky` offset shadow to match the pills), each showing one promo panel (`IMAGERY.md §6`). Each frame has a small "DOWNLOAD" arrow link under it.
- Mobile: horizontal swipe with snap.

### 3.14 FAQ
- White.
- Desktop: two columns. Left: the eyebrow and H2, a line, and the outline pill "ASK ON WHATSAPP". Right: the accordion (first item open).

### 3.15 Contact
- White, with a pastel wash from the bottom-right.
- Eyebrow, staggered H2, and a two-tone paragraph.
- Primary CTA "TALK TO RICHPROFF".
- Under it, a small person row: a 56px round photo of RichProff, the name in 600, and a line in `--grey`.

### 3.16 Footer
- `--panel` background.
- The logo, a row of arrow links, the phone number and WhatsApp link, and a hairline.
- Then "© 2027 School of MTH" with the "Pause animations" toggle repeated. ThreeBars sit bottom-right.

---

## 4. Motion

- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Reveals:** fade + rise 16px over 600ms, once, at 15% visibility. Children are staggered 70ms apart.
- **Staggered headline lines:** each line fades up 20px *and* slides in from 0 to its offset over 700ms, 90ms apart. The offset settles last, so the stagger feels deliberate.
- **Equaliser bars, illustration idle loops and carousel autoplay** all stop when animations are paused.
- Lenis lerp 0.1. Only transforms and opacity animate on scroll. The provocation text fill is the one exception, and it's `background-position` only.
- With reduced motion or animations paused, everything renders in its final state.

---

## 5. Breakpoints

`sm 640` · `md 768` · `lg 1024` · `xl 1280`. Design mobile-first. Pay the most attention to the hero illustration, the package builder and the review carousel at 360px.

# assets-input

Drop RichProff's raw photos here, then run `npm run assets`.

| File | What it is |
|---|---|
| `portrait.jpg` | Chest-up photo of RichProff, plain background preferred, at least 1500px tall |
| `avatar.jpg` | Small headshot for the CTA pill (optional; falls back to `portrait.jpg`) |
| `win-1.jpg`, `win-2.jpg`, `win-3.jpg` | Photos for the Wins cards |
| `class-*.jpg` | Optional extra classroom photos |
| `accolade-*.png` | Optional logos or certificates |

Any missing file falls back to a generated placeholder (see IMAGERY.md). Raw files here are
git-ignored; the processed outputs in `public/` are what gets committed and deployed.

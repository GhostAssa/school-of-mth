# assets-input

Put RichProff's raw photos here, then run `npm run assets`.

| File | What it is |
|---|---|
| `tutor.jpg` | Waist-up or chest-up photo of RichProff, natural light, plain or blurred background, at least 1600px tall. Convert phone HEIC files first, e.g. `ffmpeg -i photo.heic tutor.jpg` |
| `class-1.jpg` … `class-8.jpg` | Class photos. 1 and 2 are the featured "Past classes" cards; 1 is also the faint background of the dark section |
| `band.jpg` | Optional wide class photo shown under the intro |

Any missing file falls back to a generated placeholder (see IMAGERY.md §4). Raw files here are git-ignored. The processed outputs in `public/` are what gets committed and deployed.

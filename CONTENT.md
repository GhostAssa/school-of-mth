# CONTENT.md — School of MTH (v2)

Every word on the site. Transcribe it into `src/content/site.ts`.

- **CONFIRMED**: a fact from RichProff. Use exactly as written.
- **PLACEHOLDER**: realistic sample copy. Set `placeholder: true` on it. RichProff will replace it.
- `/` inside a heading marks a line break for the staggered layout.
- `‖` marks the two-tone switch: text before it is `--ink`, text after it is `--grey` (`--grey-light` on dark).

All copy is original. Nothing is translated or adapted from memedia.de's text.

---

## Confirmed facts

| Fact | Value |
|---|---|
| Brand | School of MTH |
| Tutor | RichProff (one word, capital R and capital P) |
| Session | 2026/2027 |
| MTH101 | Algebra and Trigonometry |
| MTH102 | Calculus and Applications of Calculus |
| Classes start | 22 January 2027 |
| Normal price | ₦20,000 for both courses (₦10,000 per course) |
| Early Bird price | ₦15,000 for both courses (₦7,500 per course) |
| Early Bird discount | 25% |
| Early Bird ends | 25 December 2026 (treat as 23:59 WAT) |
| Enquiries | 0811 580 6175 |
| WhatsApp | https://wa.me/2348115806175 |
| Phone | tel:+2348115806175 |
| City | Ibadan |

---

## Meta

- Title: `School of MTH — MTH101 & MTH102 tutorials by RichProff`
- Description: `First-year maths, made clear. Algebra, trigonometry and calculus with RichProff. Early Bird ₦15,000 for both courses until 25 December 2026. Classes start 22 January 2027.`

---

## Header + menu

- Pill: `TALK TO RICHPROFF` → WhatsApp
- Menu links: How it works · Build your package · Reviews · Your tutor · Packages · FAQ · Contact
- Menu footer: `0811 580 6175`

---

## 3.2 Hero

- H1: `The maths tutor / for first-years who / want it to click.`
- Tagline line 1: `NOT ANOTHER LECTURE.`
- Tagline line 2 (with the bar mark): `A CLASS THAT CLICKS.`
- Pause control: `PAUSE ANIMATIONS` / `PLAY ANIMATIONS`

## 3.3 Intro

- Paragraph: `We don't rush through the syllabus. We start with where you're stuck. ‖ First we find the gaps, then we fill them, then we drill past questions until the exam hall feels familiar.`
- CTA: `TALK TO RICHPROFF`
- Rating badge: `4.9` · `Student rating` · ★★★★★ **(PLACEHOLDER: real rating)**

## 3.4 Provocation

- Eyebrow: `BE HONEST`
- H2: `What do you actually want ‖ from a maths tutorial?`
- `01` **You just want to pass?** — `Fair enough. Plenty of tutorials promise that, hand you past questions, and hope for the best.`
- `02` **You want to really understand it?** — `Also fair. But understanding without exam practice can still leave you blank when the paper lands.`
- `03` **You want to understand it, and walk out of the exam confident?** *(scroll-fill heading)* — `Then you need both, from someone who knows how MTH101 and MTH102 are actually set. That's what every class here is built around.`
- Closing line: `That's where School of MTH starts.`

## 3.5 Steps

- Eyebrow: `HOW IT WORKS`
- H2: `Five steps. / Each one for a reason.`
- Steps:
  1. `STEP 01` **Register** — `Lock in your seat for the 2026/2027 session. Early Bird closes 25 December 2026.`
  2. `STEP 02` **Find the gaps** — `In the first week we find the topics that trip you up, so nothing slips through.`
  3. `STEP 03` **Learn it properly** — `Classes that explain the why, not just the formula, in plain language.`
  4. `STEP 04` **Practise like it's the exam** — `Past questions and timed practice until the question style feels familiar.`
  5. `STEP 05` **Walk in ready** — `Revision before the exam, so you go in knowing what to expect.`
- After-list line: `Already behind? ‖ Message RichProff and we'll work out where you should start.`

## 3.6 Package builder

- Eyebrow: `BUILD YOUR PACKAGE`
- H2: `Take what you need. / Skip what you don't.`
- Paragraph: `Some students need both courses. Some only need calculus. ‖ Pick your blocks below and we'll write your enquiry for you.`
- Hint: `Tap a block to add it. Tap it again to remove it.`
- Box A label: `AVAILABLE`
- Box B label: `SIGN ME UP FOR` — empty state `Nothing picked yet`
- Tiles:
  - `MTH101 — Algebra & Trigonometry` (course, priced)
  - `MTH102 — Calculus & Applications` (course, priced)
  - `Exam prep & past questions` (extra, no price shown) **(PLACEHOLDER: confirm whether this is included or extra)**
  - `Extra one-on-one help` (extra, no price shown) **(PLACEHOLDER: confirm availability)**
- Message label: `YOUR MESSAGE, ALREADY WRITTEN` · `COPY` (after a click: `COPIED`)
- **Message templates** (build them in `lib/enquiry.ts`):
  - Nothing selected: `Hi RichProff, I'm having a look around and would like to know more about School of MTH.`
  - One or more courses selected: `Hi RichProff, I'd like to register for {courses} for the 2026/2027 session. I saw the {priceLabel} price of {price}.{extras} What are the next steps?`
  - Only extras selected: `Hi RichProff, I'm interested in {extras} for MTH101/MTH102. Can you tell me more?`
  - `{courses}`: "MTH101", "MTH102", or "both MTH101 and MTH102".
  - `{extras}` inside the course template: ` I'm also interested in {list}.` (with a leading space). Omit it if no extras are selected.
  - `{priceLabel}`: "Early Bird" until the deadline, then "normal".
  - `{price}`: both courses → ₦15,000 / ₦20,000; one course → ₦7,500 / ₦10,000.
- Price line: `Your price: {price}`, and beside it the countdown while Early Bird is live.
- CTA: `SEND ON WHATSAPP`
- Helper: `Tap Send and WhatsApp opens with your message ready. RichProff will know exactly what you need before he replies.`
- **PLACEHOLDER:** confirm that single-course registration is allowed at the per-course price. If it isn't, the builder should require both courses (show a note: "Both courses are taught together this session").

## 3.7 After class

- Eyebrow: `AND AFTER?`
- H2: `Support that doesn't stop / when the class ends.`
- Paragraph: `A tutorial shouldn't disappear the moment you leave the room. ‖ Here's what continues between classes.` **(PLACEHOLDER: confirm all three items below)**
- Items:
  - **Questions between classes** — `Stuck on a question at night? Send it, and get pointed in the right direction.`
  - **Revision before exams** — `Focused revision sessions just before the exam, on the topics that come up most.`
  - **Ready for next semester** — `Students who do well can continue into the next set of courses.`

## 3.8 Why RichProff

- Eyebrow: `WHY RICHPROFF`
- H2: `Clear. Patient. / Built around the exam.`
- Cards:
  - **Explains the why** — `Every formula comes with the reason it works, so you can use it on questions you haven't seen.`
  - **Knows the exam** — `Lessons follow how MTH101 and MTH102 are actually examined, not just the textbook order.`
  - **No question is too basic** — `Nobody gets made to feel slow. If you didn't get it, we go again.`
- Word chips: `Patient` · `Clear` · `Exam-focused` · `Friendly` · `Structured` · `Encouraging` · `Practical` · `Straight-talking` **(PLACEHOLDER: RichProff can edit this list)**

## 3.9 Reviews

- Eyebrow: `STUDENT REVIEWS`
- H2: `What past students / say about the classes.`
- Score: `4.9` · `from 40 student reviews` **(PLACEHOLDER)**
- Cards **(all PLACEHOLDER: replace with real reviews, with permission)**:
  1. `I went from dreading MTH102 to actually enjoying calculus. Everything finally made sense.` — **T. A.** · `Oct 2026 · MTH102`
  2. `He doesn't just teach the topic, he teaches how the exam asks it. That changed everything for me.` — **F. O.** · `Sep 2026 · MTH101`
  3. `Patient, clear and funny. I never felt silly asking a question.` — **D. E.** · `Aug 2026 · MTH101`
  4. `The past-question drills were the reason I wasn't scared on exam day.` — **S. K.** · `Oct 2026 · MTH102`
  5. `Best decision of my first semester.` — **B. I.** · `Jul 2026 · MTH101`
- Disclaimer: `Reviews come from past School of MTH students and are shared with their permission.` **(PLACEHOLDER until real reviews are added)**

## 3.10 Tutor

- Eyebrow: `YOUR TUTOR`
- Name: `RichProff`
- Role: `Founder and tutor, School of MTH`
- Caption quote over the photo: `"If you can follow a story, you can follow calculus."` **(PLACEHOLDER: RichProff's own line)**
- Bio: `RichProff teaches first-year mathematics at School of MTH, focusing on the courses that trip students up most: MTH101 and MTH102. ‖ His classes break each topic down step by step, then practise it the way it shows up in the exam.` **(PLACEHOLDER: real bio, background, qualifications)**
- Link: `MESSAGE RICHPROFF`
- Stats **(all PLACEHOLDER)**: `500+` · `Students taught` | `20+` · `Classes run` | `3` · `Years teaching`

## 3.11 Past classes

- Eyebrow: `PAST CLASSES`
- H2: `Full rooms. / Real progress.`
- Line: `A few of the classes and sessions School of MTH has run.`
- Featured cards **(PLACEHOLDER: real titles, dates, photos)**:
  1. **Marathon tutorial** — chips `2 days` `Lecture theatre`
  2. **Exam revision weekend** — chips `MTH101` `Past questions`
- More classes meta: `6 classes · swipe` **(PLACEHOLDER)**
- Small cards **(PLACEHOLDER)**: `Vectors` · `Coordinate geometry` · `Limits` · `Differentiation` · `Trig identities` · `Integration`

## 3.12 Packages

- Eyebrow: `PACKAGES`
- H2: `Three ways / to get started.`
- Cards:
  1. `FOR STARTERS` **Free chat** — `Not sure where you stand? Message RichProff, tell him what's worrying you, and get an honest answer.` — CTA `START A CHAT` **(PLACEHOLDER: confirm a free chat is offered)**
  2. `BEST VALUE` **Early Bird** — `₦15,000` — `Both courses. That's ₦7,500 per course.` — struck-through `₦20,000` — chip `25% OFF` — countdown — CTA `CLAIM EARLY BIRD`
  3. `STANDARD` **Normal** — `₦20,000` — `Both courses. That's ₦10,000 per course.` — CTA `REGISTER`
- Under the cards: `Classes begin 22 January 2027`
- After 25 Dec 2026 23:59 WAT: the Early Bird card shows `EARLY BIRD HAS ENDED`, its CTA is disabled, and the Normal card becomes the featured one.

## 3.13 Promo showcase

- Eyebrow: `SHARE IT`
- H2: `Know someone in 100 level? / Send them this.`
- Line: `Download any screen for your WhatsApp status or Instagram story.`
- Link under each frame: `DOWNLOAD`
- Panel copy: see `IMAGERY.md §6`.

## 3.14 FAQ

- Eyebrow: `FAQ`
- H2: `Questions, / answered.`
- Line: `Something else on your mind? Just ask.`
- Pill: `ASK ON WHATSAPP`
- Items:
  1. **How much does it cost?** — `₦15,000 for both courses if you register by 25 December 2026 (Early Bird). After that, ₦20,000 for both courses.` *(open by default)*
  2. **Can I take just one course?** — **PLACEHOLDER**: `Yes. It's ₦7,500 per course on Early Bird, or ₦10,000 per course after.` (confirm with RichProff)
  3. **When do classes start?** — `22 January 2027.`
  4. **Where are classes held?** — **PLACEHOLDER**: venue / online / hybrid.
  5. **What if I miss a class?** — **PLACEHOLDER**: catch-up policy.
  6. **How do I pay?** — **PLACEHOLDER**: payment method.
  7. **Who teaches the classes?** — `RichProff teaches the classes himself.` **(confirm)**

## 3.15 Contact

- Eyebrow: `CONTACT`
- H2: `Let's talk about / your maths.`
- Paragraph: `No pressure and no sales pitch. ‖ Tell RichProff which course worries you most, and he'll tell you honestly how he can help.`
- CTA: `TALK TO RICHPROFF`
- Person row: `RichProff` · `You talk straight to me.`

## 3.16 Footer

- `School of MTH — first-year maths with RichProff`
- Links: How it works · Packages · Reviews · FAQ · WhatsApp
- `0811 580 6175`
- `© 2027 School of MTH`

/**
 * School of MTH — every word on the site (v2).
 *
 * Transcribed from CONTENT.md. Anything marked `placeholder: true` is sample copy
 * waiting for RichProff's real figures, reviews or photos: edit it here and remove
 * the flag. Remaining placeholders are printed as a table during `next build`.
 *
 * Conventions:
 * - Headline arrays are the staggered lines (`/` in CONTENT.md).
 * - `tt("lead ‖ rest")` is two-tone text: lead in --ink, rest in --grey.
 */

import generated from "./generated-assets.json";

export type Placeholder = { placeholder?: true };

/** Two-tone text (DESIGN.md §1): `lead` in ink, `rest` in grey, same paragraph. */
export type TwoTone = { lead: string; rest: string };

/** Split CONTENT.md's `‖` marker into the two tones. */
function tt(text: string): TwoTone {
  const [lead, rest = ""] = text.split("‖");
  return { lead: lead.trim(), rest: rest.trim() };
}

export type FaqItem = Placeholder & { question: string; answer: string };
export type Review = Placeholder & { quote: string; name: string; meta: string; rating: number };
export type Stat = Placeholder & { value: number; suffix: string; label: string };
export type TileId = "mth101" | "mth102" | "examPrep" | "oneOnOne";
export type Tile = Placeholder & {
  id: TileId;
  label: string;
  kind: "course" | "extra";
  /** How the tile reads inside the generated message. */
  inMessage: string;
};

/**
 * "Feedback form for RichProff's School of MTH" (Google Form, 19 Nov 2026): every rating
 * submitted, in order. All 6 respondents authorised publishing their feedback. The overall
 * score and the star breakdown are calculated from this list, not typed in.
 */
const FORM_RATINGS = [5, 5, 4, 5, 5, 5];
const average = FORM_RATINGS.reduce((a, b) => a + b, 0) / FORM_RATINGS.length;
const SCORE = average.toFixed(1); // 4.83 → "4.8"

const WHATSAPP = "https://wa.me/2348115806175";
const TEL = "tel:+2348115806175";
const PHONE = "0811 580 6175";

const assets = generated as {
  tutor: Placeholder & { note?: string };
  classes: (Placeholder & { note?: string })[];
  band?: Placeholder & { note?: string };
  provocation?: Placeholder & { note?: string };
};

export const site = {
  meta: {
    title: "School of MTH — MTH101 & MTH102 tutorials by RichProff",
    description:
      "First-year maths, made clear. Algebra, trigonometry and calculus with RichProff. Early Bird ₦15,000 for both courses until 25 December 2026. Classes start 22 January 2027.",
    url: "https://schoolofmth.vercel.app",
  },

  brand: {
    name: "School of MTH",
    tutor: "RichProff",
    session: "2026/2027",
  },

  contact: {
    phone: PHONE,
    whatsapp: WHATSAPP,
    tel: TEL,
    city: "Ibadan",
    timeZone: "Africa/Lagos",
  },

  courses: {
    mth101: { code: "MTH101", name: "Algebra and Trigonometry" },
    mth102: { code: "MTH102", name: "Calculus and Applications of Calculus" },
    /** Offered by RichProff (Nov 2026) but not part of this session's sign-up. */
    mth103: { code: "MTH103", name: "Vectors and Coordinate Geometry" },
  },

  dates: {
    /** Early Bird ends 25 Dec 2026, treated as 23:59 WAT (CONTENT.md). */
    earlyBirdEnds: "2026-12-25T23:59:00+01:00",
    earlyBirdEndsLabel: "25 December 2026",
    /** 22 Jan 2027 00:00 WAT */
    classesStart: "2027-01-22T00:00:00+01:00",
    classesStartLabel: "22 January 2027",
  },

  /** All prices in naira. Components format them; nothing is hard-coded elsewhere. */
  pricing: {
    earlyBird: { both: 15_000, perCourse: 7_500 },
    normal: { both: 20_000, perCourse: 10_000 },
    discountPercent: 25,
  },

  header: {
    pill: "Talk to RichProff",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Build your package", href: "#build" },
      { label: "Reviews", href: "#reviews" },
      { label: "Your tutor", href: "#tutor" },
      { label: "Packages", href: "#packages" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
    menuFooter: PHONE,
  },

  hero: {
    h1: ["The maths tutor", "for first-years who", "want it to click."],
    tagline: ["Not another lecture.", "A class that clicks."],
    pause: "Pause animations",
    play: "Play animations",
    illustrationLabel:
      "Line drawing of a university campus turning into mathematics: a coordinate grid whose parabola becomes a hill, a clock tower, a lecture theatre, trees, a chalkboard with a sine wave and a compass drawing an arc.",
  },

  intro: {
    text: tt(
      "We don't rush through the syllabus. We start with where you're stuck. ‖ First we find the gaps, then we fill them, then we drill past questions until the exam hall feels familiar.",
    ),
    cta: "Talk to RichProff",
    rating: { score: SCORE, label: "Student rating" },
  },

  provocation: {
    eyebrow: "Be honest",
    h2: tt("What do you actually want ‖ from a maths tutorial?"),
    items: [
      {
        num: "01",
        question: "You just want to pass?",
        answer:
          "Fair enough. Plenty of tutorials promise that, hand you past questions, and hope for the best.",
      },
      {
        num: "02",
        question: "You want to really understand it?",
        answer:
          "Also fair. But understanding without exam practice can still leave you blank when the paper lands.",
      },
      {
        num: "03",
        question: "You want to understand it, and walk out of the exam confident?",
        answer:
          "Then you need both, from someone who knows how MTH101 and MTH102 are actually set. That's what every class here is built around.",
      },
    ],
    closing: "That's where School of MTH starts.",
  },

  steps: {
    eyebrow: "How it works",
    h2: ["Five steps.", "Each one for a reason."],
    items: [
      {
        num: "01",
        title: "Register",
        body: "Lock in your seat for the 2026/2027 session. Early Bird closes 25 December 2026.",
      },
      {
        num: "02",
        title: "Find the gaps",
        body: "In the first week we find the topics that trip you up, so nothing slips through.",
      },
      {
        num: "03",
        title: "Learn it properly",
        body: "Classes that explain the why, not just the formula, in plain language.",
      },
      {
        num: "04",
        title: "Practise like it's the exam",
        body: "Past questions and timed practice until the question style feels familiar.",
      },
      {
        num: "05",
        title: "Walk in ready",
        body: "Revision before the exam, so you go in knowing what to expect.",
      },
    ],
    after: tt("Already behind? ‖ Message RichProff and we'll work out where you should start."),
  },

  builder: {
    eyebrow: "Build your package",
    h2: ["Take what you need.", "Skip what you don't."],
    text: tt(
      "Some students need both courses. Some only need calculus. ‖ Pick your blocks below and we'll write your enquiry for you.",
    ),
    hint: "Tap a block to add it. Tap it again to remove it.",
    available: "Available",
    selected: "Sign me up for",
    empty: "Nothing picked yet",
    tiles: [
      { id: "mth101", label: "MTH101 — Algebra & Trigonometry", kind: "course", inMessage: "MTH101" },
      { id: "mth102", label: "MTH102 — Calculus & Applications", kind: "course", inMessage: "MTH102" },
      {
        id: "examPrep",
        label: "Exam prep & past questions",
        kind: "extra",
        inMessage: "exam prep and past questions",
        placeholder: true,
      },
      {
        id: "oneOnOne",
        label: "Extra one-on-one help",
        kind: "extra",
        inMessage: "extra one-on-one help",
        placeholder: true,
      },
    ] as Tile[],
    /**
     * PLACEHOLDER: is single-course registration allowed at the per-course price?
     * If RichProff says no, set `allowed: false`: the two course tiles then move together
     * and `note` is shown.
     */
    singleCourse: {
      placeholder: true,
      allowed: true,
      note: "Both courses are taught together this session",
    },
    messageLabel: "Your message, already written",
    copy: "Copy",
    copied: "Copied",
    copyFallback: "Press Ctrl/Cmd + C",
    priceLabel: "Your price:",
    cta: "Send on WhatsApp",
    helper:
      "Tap Send and WhatsApp opens with your message ready. RichProff will know exactly what you need before he replies.",
    /** Message templates (CONTENT.md §3.6). Filled in by lib/enquiry.ts. */
    templates: {
      none: "Hi RichProff, I'm having a look around and would like to know more about School of MTH.",
      courses:
        "Hi RichProff, I'd like to register for {courses} for the 2026/2027 session. I saw the {priceLabel} price of {price}.{extras} What are the next steps?",
      extrasInCourses: " I'm also interested in {list}.",
      extrasOnly: "Hi RichProff, I'm interested in {extras} for MTH101/MTH102. Can you tell me more?",
      bothCourses: "both MTH101 and MTH102",
      earlyBirdLabel: "Early Bird",
      normalLabel: "normal",
    },
  },

  /**
   * Why RichProff, in his students' own words: every line below comes from the November 2026
   * feedback form (lightly tidied, nothing added). Nothing here is marketing copy.
   */
  why: {
    eyebrow: "In his students' words",
    /** "Very explanatory class, experienced teacher, the classes were really fun" (Ivienagbor Ebenezer). */
    h2: ["Explanatory. Experienced.", "Fun."],
    cards: [
      {
        icon: "why",
        title: "Knows mathematics in depth",
        quote: "No matter how difficult a problem is, he will find his way around it.",
        by: "Taiwo Oladimeji",
      },
      {
        icon: "hand",
        title: "An expert in what students need",
        quote: "Not only in the course but in recognising the needs of the students.",
        by: "Ekwueme Danny",
      },
      {
        icon: "exam",
        title: "A good place to understand lectures",
        quote: "The class interaction makes it both academic and social.",
        by: "Babalola Francis",
      },
    ] as const,
    /** Words students used to describe RichProff and his classes. */
    words: {
      list: [
        "Explanatory",
        "Experienced",
        "Expert",
        "Honest",
        "Fun",
        "Exciting",
        "Interesting",
        "Laid back but challenging",
        "Academic and social",
      ],
      caption: "Words students used in the School of MTH feedback form, November 2026.",
    },
  },

  reviews: {
    eyebrow: "Student reviews",
    h2: ["What past students", "say about the classes."],
    score: {
      value: SCORE,
      count: `from ${FORM_RATINGS.length} student reviews`,
      ratings: FORM_RATINGS,
      /** Count per star, 5 → 1, for the breakdown bars. */
      breakdown: [5, 4, 3, 2, 1].map((stars) => ({ stars, count: FORM_RATINGS.filter((r) => r === stars).length })),
    },
    /** The five clearest responses from the form, shortened to their main point. */
    items: [
      {
        quote:
          "Laid back but challenging. He's definitely an expert, not only in the course but in recognising what students need, switching easily between lecturing, jokes and breaks.",
        name: "Ekwueme Danny",
        meta: "Computer Science",
        rating: 5,
      },
      {
        quote:
          "School of MTH made me believe there's no concept I can't master. It improved me considerably and broke the limits I had set for myself.",
        name: "Ebiaku Christian",
        meta: "Medicine (MBBS)",
        rating: 4,
      },
      {
        quote:
          "RichProff knows mathematics in depth. No matter how difficult a problem is, he finds his way around it, and his classes are interesting and fun.",
        name: "Taiwo Oladimeji",
        meta: "Electrical & Electronics Engineering",
        rating: 5,
      },
      {
        quote: "Very explanatory classes and an experienced teacher. The classes were really fun and exciting.",
        name: "Ivienagbor Ebenezer",
        meta: "Medicine & Surgery",
        rating: 5,
      },
      {
        quote:
          "A great place to understand lectures to the max. The class interaction made it both academic and social.",
        name: "Babalola Francis",
        meta: "Statistics",
        rating: 5,
      },
    ] as Review[],
    disclaimer: {
      text: "From School of MTH's student feedback form, November 2026. Shared with each student's permission; some reviews are shortened.",
    },
  },

  tutor: {
    eyebrow: "Your tutor",
    name: "RichProff",
    /** Full name for the "Your tutor" heading (confirmed 23 Nov 2026). */
    fullName: "Richard Efebe O.",
    role: "Founder and tutor, School of MTH",
    /** RichProff's own line (Nov 2026). */
    quote: { text: "“It's not how far, but how well.”" },
    /** First sentence: what he teaches. Second: how students describe him (feedback form, Nov 2026). */
    /** Profile confirmed by RichProff (30 Nov 2026), edited for the page. */
    bio: tt(
      "RichProff holds first-class honours in Mathematics at both Bachelor’s and Master’s level. ‖ He has tutored students at every stage, from secondary-school exams to university courses, and his students keep earning distinctions across the board. He’s your man.",
    ),
    link: "Message RichProff",
    /** Confirmed by RichProff (22 Nov 2026). */
    stats: [
      { value: 500, suffix: "+", label: "Students taught" },
      { value: 50, suffix: "+", label: "Classes run" },
      { value: 5, suffix: "+", label: "Years teaching" },
    ] as Stat[],
    /** Credentials, confirmed by RichProff (22 Nov 2026). */
    credentials: [
      "First-class honours in Mathematics: Bachelor’s and Master’s degrees",
      "Assisted with academic and non-academic activities in the Department of Mathematics, University of Ibadan",
      "Volunteer mathematics tutor with more than two charity foundations, for children in the diaspora",
      "Multiple awards of excellence in mathematics",
      "Recognised as one of the Top 100 Africa Future Leaders, 2025",
    ],
    /** Exam levels he tutors (confirmed 30 Nov 2026). */
    levels: {
      label: "Levels he teaches",
      list: ["O’Level", "A’Level", "Cambridge IGCSE", "UTME", "Direct Entry (DE)", "University"],
    },
    photo: {
      src: "/photos/tutor",
      alt: "RichProff, founder and tutor of School of MTH",
    },
  },

  pastClasses: {
    eyebrow: "Past classes",
    h2: ["Full rooms.", "Real progress."],
    line: "A few of the classes and sessions School of MTH has run.",
    featured: [
      { placeholder: true, title: "Marathon tutorial", chips: ["2 days", "Lecture theatre"] },
      { placeholder: true, title: "Exam revision weekend", chips: ["MTH101", "Past questions"] },
    ],
    moreLabel: "More classes",
    moreMeta: { placeholder: true, text: "6 classes · swipe" },
    more: {
      placeholder: true,
      list: [
        { title: "Vectors", chip: "MTH103" },
        { title: "Coordinate geometry", chip: "MTH103" },
        { title: "Limits", chip: "MTH102" },
        { title: "Differentiation", chip: "MTH102" },
        { title: "Trig identities", chip: "MTH101" },
        { title: "Integration", chip: "MTH102" },
      ],
    },
    photoComingSoon: "Photo coming soon",
    /** Alt text for public/photos/class-1…8 (what each photo actually shows). */
    photoAlts: [
      "RichProff teaching at the whiteboards in front of a packed lecture theatre",
      "RichProff teaching a full classroom at the whiteboards",
      "Students following a School of MTH class from the benches",
      "Rows of students in a School of MTH class, notes open",
      "A full lecture theatre during a School of MTH class",
      "Students working through questions in the lecture theatre",
      "Close-up of students taking notes during a class",
      "RichProff writing working on the whiteboard as students follow",
    ],
  },

  /** Photo moments added once real photos arrived (dates from the camera files). */
  photos: {
    band: {
      src: "/photos/band",
      alt: "A packed lecture theatre during a School of MTH class, with RichProff at the whiteboards",
      caption: "A full lecture theatre, June 2026",
    },
    /** Steps gallery: one photo per step, cross-fading as the active step changes. */
    steps: ["/photos/class-2", "/photos/class-8", "/photos/class-1", "/photos/class-7", "/photos/class-6"],
  },

  packages: {
    eyebrow: "Packages",
    h2: ["Three ways", "to get started."],
    free: {
      placeholder: true,
      eyebrow: "For starters",
      title: "Free chat",
      body: "Not sure where you stand? Message RichProff, tell him what's worrying you, and get an honest answer.",
      cta: "Start a chat",
    },
    earlyBird: {
      eyebrow: "Best value",
      title: "Early Bird",
      body: "Both courses. That's ₦7,500 per course.",
      chip: "25% OFF",
      cta: "Claim Early Bird",
      ended: "Early Bird has ended",
    },
    normal: {
      eyebrow: "Standard",
      title: "Normal",
      body: "Both courses. That's ₦10,000 per course.",
      cta: "Register",
    },
    footnote: "Classes begin 22 January 2027",
    mth103Note: "RichProff also teaches MTH103, Vectors and Coordinate Geometry.",
  },

  promo: {
    /** Flyers only (exported to flyers/ by scripts/export-promo.mjs; not shown on the site). */
    footer: PHONE,
    panels: [
      {
        eyebrow: "2026/2027 session",
        headline: [["Struggling with"], [{ blue: "MTH101" }, " or"], [{ blue: "MTH102" }, "?"]],
        pill: "There's still time",
        alt: "Promo screen: Struggling with MTH101 or MTH102? There's still time. Photo of RichProff teaching at the whiteboard.",
      },
      {
        eyebrow: "Early Bird · 25% off",
        headline: [["MTH101 +"], ["MTH102."]],
        pill: "Ends 25 Dec 2026",
        alt: "Promo screen: Early Bird. MTH101 and MTH102 for ₦15,000, was ₦20,000. 25% off, ends 25 Dec 2026. Photo of a full lecture theatre.",
      },
      {
        eyebrow: "Courses RichProff teaches",
        headline: [["Three courses."], [{ blue: "One tutor." }]],
        pill: "Taught by RichProff",
        alt: "Promo screen: Three courses, one tutor. MTH101 Algebra and Trigonometry, MTH102 Calculus, MTH103 Vectors and Coordinate Geometry. Taught by RichProff.",
      },
      {
        eyebrow: "Classes start 22 January 2027",
        headline: [["It's not how far,"], [{ blue: "but how well." }]],
        pill: "Talk to RichProff",
        alt: "Promo screen: photo of RichProff with his line, “It's not how far, but how well.” Classes start 22 January 2027.",
      },
    ] as {
      eyebrow: string;
      headline: (string | { blue: string })[][];
      pill: string;
      alt: string;
    }[],
    /** Flyer 3: the three courses. Topic lists are placeholders for RichProff to confirm. */
    courses: {
      placeholder: true,
      list: [
        { code: "MTH101", name: "Algebra & Trigonometry", topics: "Indices · Logarithms · Trig identities" },
        { code: "MTH102", name: "Calculus & Applications", topics: "Limits · Differentiation · Integration" },
        { code: "MTH103", name: "Vectors & Coordinate Geometry", topics: "Vectors · Lines · Circles · Conics" },
      ],
    },
  },

  faq: {
    eyebrow: "FAQ",
    h2: ["Questions,", "answered."],
    line: "Something else on your mind? Just ask.",
    pill: "Ask on WhatsApp",
    items: [
      {
        question: "How much does it cost?",
        answer:
          "₦15,000 for both courses if you register by 25 December 2026 (Early Bird). After that, ₦20,000 for both courses.",
      },
      {
        placeholder: true,
        question: "Can I take just one course?",
        answer: "Yes. It's ₦7,500 per course on Early Bird, or ₦10,000 per course after.",
      },
      { question: "When do classes start?", answer: "22 January 2027." },
      {
        placeholder: true,
        question: "Where are classes held?",
        answer: "In Ibadan. RichProff will confirm the venue, and whether there's an online option, when you register.",
      },
      {
        placeholder: true,
        question: "What if I miss a class?",
        answer: "Message RichProff and he'll tell you how to catch up on what you missed.",
      },
      {
        placeholder: true,
        question: "How do I pay?",
        answer: "Message RichProff on WhatsApp to register and he'll send you the payment details.",
      },
      {
        question: "Do you teach MTH103?",
        answer:
          "Yes. RichProff also teaches MTH103, Vectors and Coordinate Geometry. This session's registration is for MTH101 and MTH102.",
      },
      {
        placeholder: true,
        question: "Who teaches the classes?",
        answer: "RichProff teaches the classes himself.",
      },
    ] as FaqItem[],
  },

  contactSection: {
    eyebrow: "Contact",
    h2: ["Let's talk about", "your maths."],
    text: tt(
      "No pressure and no sales pitch. ‖ Tell RichProff which course worries you most, and he'll tell you honestly how he can help.",
    ),
    cta: "Talk to RichProff",
    personLine: "You talk straight to me.",
  },

  footer: {
    tagline: "School of MTH — first-year maths with RichProff",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Packages", href: "#packages" },
      { label: "Reviews", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
      { label: "WhatsApp", href: WHATSAPP },
    ],
    copyright: "© 2027 School of MTH",
  },

  /** Which processed images are still fallbacks. Written by scripts/photos.mjs. */
  assets,
} as const;

export type Site = typeof site;

/**
 * School of MTH — every word on the site.
 *
 * Transcribed from CONTENT.md. Anything marked `placeholder: true` is sample copy
 * waiting for RichProff's real figures, quotes or photos. Edit this one file to
 * swap them in, then remove the flag. Remaining placeholders are listed in the
 * build output and shown with a small badge in `next dev` (never in production).
 */

import generated from "./generated-assets.json";

/** Two-tone headline: `muted` is set in grey, `main` in full black/white. */
export type TwoTone = { muted: string; main: string };

export type Placeholder = { placeholder?: true };

export type Stat = Placeholder & {
  value: number;
  decimals: number;
  suffix: string;
  display: string;
  label: string;
};

export type Win = Placeholder & {
  chips: string[];
  headline: string;
  quote: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  /** True while the card image is the generated "Photo coming soon" card. */
  imagePlaceholder?: true;
};

export type Course = {
  chip: string;
  title: string;
  description: string;
  topics?: Placeholder & { items: string[] };
  primary: boolean;
  icon: "squared" | "integral" | "papers" | "chat";
} & Placeholder;

export type FaqItem = Placeholder & { question: string; answer: string };

const WHATSAPP = "https://wa.me/2348115806175";
const TEL = "tel:+2348115806175";
const PHONE = "0811 580 6175";

export const site = {
  meta: {
    title: "School of MTH — MTH101 & MTH102 Tutorials by RichProff",
    description:
      "Algebra, Trigonometry and Calculus for first-year students, taught by RichProff. Early Bird ₦15,000 for both courses until 25 December 2026. Classes start 22 January 2027.",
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
    location: "University of Ibadan",
    timeZone: "Africa/Lagos",
  },

  dates: {
    /** 25 Dec 2026 00:00 WAT */
    earlyBirdEnds: "2026-12-25T00:00:00+01:00",
    earlyBirdEndsLabel: "25 December 2026",
    /** 22 Jan 2027 00:00 WAT */
    classesStart: "2027-01-22T00:00:00+01:00",
    classesStartLabel: "22 January 2027",
  },

  courses: {
    mth101: "MTH101 — Algebra and Trigonometry",
    mth102: "MTH102 — Calculus and Applications of Calculus",
  },

  nav: {
    links: [
      { label: "Courses", href: "#courses" },
      { label: "Track record", href: "#track-record" },
      { label: "Process", href: "#process" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Enroll now",
    strip: {
      left: "Ibadan",
      centre: "Enrolling now",
      right: "Early Bird",
      rightAfter: "Session starts",
    },
  },

  hero: {
    eyebrow: "Algebra · Trigonometry · Calculus · Exam prep",
    h1: {
      muted: "School of MTH.",
      // The two course codes get the scramble effect.
      codes: ["MTH101", "MTH102"] as const,
      line2: "MTH101 & MTH102,",
      line3: "made simple.",
    },
    sub: "First-year maths, taught the friendly way by RichProff. Algebra, trigonometry and calculus, broken down until it clicks. Classes start 22 January 2027.",
    primaryCta: "Book a free consult with RichProff",
    secondaryCta: "View courses",
    portraitAlt:
      "Portrait of RichProff, the School of MTH tutor, drawn in thousands of small dots and maths symbols that drift away like dust.",
  },

  problem: {
    h2: { muted: "Maths can feel hard.", main: "It shouldn't stay that way." } as TwoTone,
    intro:
      "First-year maths trips up more students than almost any other course. Usually it isn't the subject. It's how it's taught.",
    cards: [
      {
        icon: "book",
        title: "Textbooks that lose you",
        body: "Dense explanations that assume you already understand the topic.",
      },
      {
        icon: "clock",
        title: "Exam-hall blank-outs",
        body: "Formulas that make sense in class and vanish the moment the paper lands.",
      },
      {
        icon: "bubble",
        title: "No one to ask",
        body: "Big lecture halls make it hard to get your question answered before the next topic piles on.",
      },
      {
        icon: "trend",
        title: "Falling behind early",
        body: "Miss one foundation in week two and week ten feels impossible.",
      },
    ] as const,
  },

  coursesSection: {
    eyebrow: "What we teach",
    h2: { muted: "Built for first-year students.", main: "Two courses. One tutor." } as TwoTone,
    cards: [
      {
        chip: "MTH101",
        title: "Algebra & Trigonometry",
        description:
          "Equations, functions, identities and the foundations everything else is built on.",
        topics: {
          placeholder: true,
          items: ["Sets", "Indices", "Logarithms", "Quadratics", "Trig identities", "Sequences"],
        },
        primary: true,
        icon: "squared",
      },
      {
        chip: "MTH102",
        title: "Calculus & Applications",
        description:
          "Limits, derivatives, integrals, and how to actually use them in exam questions.",
        topics: {
          placeholder: true,
          items: [
            "Limits",
            "Differentiation",
            "Integration",
            "Rates of change",
            "Maxima & minima",
            "Areas",
          ],
        },
        primary: true,
        icon: "integral",
      },
      {
        chip: "Exam prep",
        title: "Past questions, timed",
        description: "Real past questions in the exact format your exam will use.",
        primary: false,
        icon: "papers",
      },
      {
        chip: "Support",
        title: "Stuck? Ask.",
        description:
          "Questions answered between classes, so you never sit on a confusion for a week.",
        primary: false,
        icon: "chat",
        placeholder: true,
      },
    ] as Course[],
  },

  trackRecord: {
    eyebrow: "Track record",
    h2: { muted: "Real students.", main: "Real results." } as TwoTone,
    stats: [
      { placeholder: true, value: 500, decimals: 0, suffix: "+", display: "500+", label: "Students taught" },
      { placeholder: true, value: 92, decimals: 0, suffix: "%", display: "92%", label: "Pass rate" },
      { placeholder: true, value: 6, decimals: 0, suffix: "", display: "6", label: "Cohorts run" },
      { placeholder: true, value: 4.9, decimals: 1, suffix: "/5", display: "4.9/5", label: "Student rating" },
    ] as Stat[],
  },

  wins: {
    eyebrow: "Selected wins",
    h2: { muted: "The proof is in the results.", main: "Here's some of it." } as TwoTone,
    cards: [
      {
        placeholder: true,
        imagePlaceholder: true,
        chips: ["MTH102", "Cohort 4"],
        headline: "From a carry-over scare to an A in calculus.",
        quote:
          "I went from dreading MTH102 to actually enjoying it. RichProff breaks things down until they click.",
        name: "[Student name]",
        role: "100L",
        image: "/results/win-1",
        imageAlt: "Placeholder image: photo coming soon",
      },
      {
        placeholder: true,
        imagePlaceholder: true,
        chips: ["MTH101", "Exam prep"],
        headline: "Top of the class in algebra.",
        quote: "He doesn't just teach the topic. He teaches how the exam asks it.",
        name: "[Student name]",
        role: "100L",
        image: "/results/win-2",
        imageAlt: "Placeholder image: photo coming soon",
      },
      {
        placeholder: true,
        imagePlaceholder: true,
        chips: ["Marathon class", "Coordinate geometry"],
        headline: "A full lecture theatre for a 2-day marathon.",
        quote: "Five hours on a Saturday and nobody left early.",
        name: "[Student name]",
        role: "100L",
        image: "/results/win-3",
        imageAlt: "Placeholder image: photo coming soon",
      },
    ] as Win[],
    accolades: {
      placeholder: true,
      items: [
        "Best tutorial, Faculty of Science 2026",
        "Featured by [Campus media]",
        "[Award / recognition]",
        "[Partner / association]",
      ],
    },
  },

  bigType: {
    lines: ["MORE", "THAN", "JUST", "CLASSES"],
    paragraph:
      "Structured lessons, real past questions, and a tutor who actually answers when you're stuck. Everything you need to walk into the exam hall confident.",
    cta: "Book a free consult",
  },

  process: {
    eyebrow: "How it works",
    h2: { muted: "Simple from day one.", main: "Four steps." } as TwoTone,
    steps: [
      { num: "01.", title: "Register", body: "Lock in your seat. Early Bird closes 25 December 2026." },
      {
        num: "02.",
        title: "Diagnose",
        body: "We find your weak spots in the first week, so nothing slips through.",
      },
      { num: "03.", title: "Learn", body: "Live classes that explain the why, not just the formula." },
      {
        num: "04.",
        title: "Practise",
        body: "Past questions and timed practice until the exam feels familiar.",
      },
    ],
  },

  pricing: {
    eyebrow: "Pricing",
    h2: { muted: "Pick your package.", main: "Both courses included." } as TwoTone,
    earlyBird: {
      chip: "25% OFF",
      name: "Early Bird",
      price: "₦15,000",
      perCourse: "₦7,500 per course",
      was: "₦20,000",
      cta: "Enroll now",
      countdownPrefix: "Ends in",
      discount: "25%",
    },
    normal: {
      name: "Normal",
      price: "₦20,000",
      perCourse: "₦10,000 per course",
      cta: "Enroll now",
    },
    footnote: "Classes begin 22 January 2027",
  },

  promo: {
    eyebrow: "Share it",
    h2: { muted: "Know someone in 100 level?", main: "Send them this." } as TwoTone,
    intro: "Tap any screen to download it for your WhatsApp status or Instagram story.",
    panels: [
      {
        caption: ["Struggling with ", { blue: "MTH101" }, " or ", { blue: "MTH102" }, "?"],
        small: "There's still time.",
        alt: "Promo screen: Struggling with MTH101 or MTH102? There's still time.",
      },
      {
        caption: [{ blue: "25% off." }, " Both courses."],
        small: "Early Bird ends 25 Dec 2026",
        alt: "Promo screen: 25% off. Both courses. ₦15,000, was ₦20,000. Early Bird ends 25 Dec 2026.",
      },
      {
        caption: ["Algebra. Trig. ", { blue: "Calculus." }],
        small: "Taught by RichProff",
        alt: "Promo screen: Algebra. Trig. Calculus. Taught by RichProff.",
      },
      {
        caption: ["Classes start ", { blue: "22 Jan 2027." }],
        small: "WhatsApp 0811 580 6175",
        alt: "Promo screen: Classes start 22 Jan 2027. Enroll now. WhatsApp 0811 580 6175.",
      },
    ] as { caption: (string | { blue: string })[]; small: string; alt: string }[],
    footer: `Enquiries · ${PHONE}`,
    download: "Download",
  },

  faq: {
    h2: "Still got questions?",
    line: "Can't find your answer? Message RichProff directly.",
    cta: "Message on WhatsApp",
    items: [
      {
        placeholder: true,
        question: "Can I take only one course?",
        answer: "PLACEHOLDER: confirm whether single-course registration is allowed and its price.",
      },
      {
        question: "What if I register after 25 December?",
        answer: "You'll pay the normal price of ₦20,000 for both courses. Everything else is the same.",
      },
      {
        placeholder: true,
        question: "Where are classes held?",
        answer: "PLACEHOLDER: venue / online / hybrid.",
      },
      {
        placeholder: true,
        question: "What if I miss a class?",
        answer: "PLACEHOLDER: recording or catch-up policy.",
      },
      { placeholder: true, question: "How do I pay?", answer: "PLACEHOLDER: payment method." },
      {
        placeholder: true,
        question: "Who teaches the classes?",
        answer: "RichProff teaches every class himself.",
      },
      { question: "When do classes start?", answer: "22 January 2027." },
    ] as FaqItem[],
  },

  closing: {
    h2: { muted: "Don't start the semester", main: "behind." } as TwoTone,
    sub: "Early Bird pricing ends 25 December 2026.",
    cta: "Enroll now",
    line: `Enquiries · ${PHONE}`,
  },

  footer: {
    tagline: "School of MTH — mathematics tutorials by RichProff",
    links: [
      { label: "Courses", href: "#courses" },
      { label: "Track record", href: "#track-record" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
      { label: "WhatsApp", href: WHATSAPP },
    ],
    copyright: "© 2027 School of MTH",
  },

  /**
   * Which processed images are still generated fallbacks. Written by
   * `npm run assets` (scripts/*.mjs) — don't edit by hand.
   */
  assets: generated as {
    portrait: Placeholder & { note: string };
    avatar: Placeholder & { note: string };
    wins: (Placeholder & { note: string })[];
  },
} as const;

// Card images follow whatever the asset pipeline produced.
site.wins.cards.forEach((card, i) => {
  if (!site.assets.wins[i]?.placeholder) {
    delete card.imagePlaceholder;
    card.imageAlt = `${card.headline} — ${card.chips.join(", ")}`;
  }
});

export type Site = typeof site;

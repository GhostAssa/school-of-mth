import type { ReactNode } from "react";
import { site } from "@/content/site";
import { naira } from "@/lib/enquiry";
import { Logo } from "../brand/Logo";
import { Mark } from "../brand/Mark";

/**
 * 1080×1920 flyers for WhatsApp status / Instagram stories (IMAGERY.md §7, rebuilt Nov 2026
 * around the real photos). Rendered full size on /promo?panel=N and exported to
 * public/promo/panel-N.png by scripts/export-promo.mjs; the site shows the PNGs.
 *
 * 1 · Photo of RichProff at the board + "Struggling with MTH101, MTH102 or MTH103?"
 * 2 · Navy price flyer: ₦15,000 Early Bird, 25% off sticker, lecture-theatre photo
 * 3 · Three course cards + RichProff avatar
 * 4 · Portrait with his line "It's not how far, but how well." + start date
 */
export function PromoPanel({ n }: { n: 1 | 2 | 3 | 4 }) {
  const Panel = PANELS[n];
  return (
    <div data-panel={n} className="relative h-[1920px] w-[1080px] overflow-hidden bg-white text-ink">
      <Panel />
    </div>
  );
}

const P = site.promo;
const OFFSETS = [0, 0.3, 0.08, 0.22];

/** Staggered headline; `{ blue }` parts are blue (or sky on dark). */
function Headline({ n, size, dark }: { n: number; size: number; dark?: boolean }) {
  return (
    <h1
      className={`font-semibold tracking-[-0.035em] ${dark ? "text-white" : "text-ink"}`}
      style={{ fontSize: size, lineHeight: 1.02 }}
    >
      {P.panels[n - 1].headline.map((line, i) => (
        <span key={i} className="block" style={{ marginLeft: `${OFFSETS[i]}em` }}>
          {line.map((part, j) =>
            typeof part === "string" ? (
              <span key={j}>{part}</span>
            ) : (
              <span key={j} className={dark ? "text-sky" : "text-blue"}>
                {part.blue}
              </span>
            ),
          )}
        </span>
      ))}
    </h1>
  );
}

function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`text-[30px] font-semibold tracking-[0.14em] uppercase ${dark ? "text-sky" : "text-blue"}`}>
      {children}
    </p>
  );
}

/** Solid pill with the offset shadow and the three bars, at flyer scale. */
function Pill({ n, dark }: { n: number; dark?: boolean }) {
  return (
    <span
      className={`inline-flex h-[120px] items-center gap-[26px] rounded-full whitespace-nowrap px-[56px] text-[38px] font-medium tracking-[0.06em] uppercase ${
        dark ? "bg-white text-navy" : "bg-blue text-white"
      }`}
      style={{ boxShadow: `10px 10px 0 ${dark ? "var(--sky)" : "var(--navy)"}` }}
    >
      <svg width="40" height="36" viewBox="0 0 18 16" aria-hidden>
        {(dark ? ["var(--navy)", "var(--blue-bright)", "var(--sky)"] : ["var(--white)", "var(--sky)", "var(--ice)"]).map(
          (c, i) => (
            <rect key={c} x={i * 7} y="0" width="4" height="16" rx="2" fill={c} />
          ),
        )}
      </svg>
      {P.panels[n - 1].pill}
    </span>
  );
}

function Phone({ dark }: { dark?: boolean }) {
  return (
    <p className={`text-[34px] font-medium tracking-[0.04em] ${dark ? "text-grey-light" : "text-grey"}`}>
      WhatsApp · {P.footer}
    </p>
  );
}

function Photo({ src, className = "", position = "50% 50%" }: { src: string; className?: string; position?: string }) {
  return <img src={src} alt="" className={`object-cover ${className}`} style={{ objectPosition: position }} />;
}

/* ───────────── 1 · At the board ───────────── */
function Panel1() {
  return (
    <>
      <Photo src="/photos/promo-board.jpg" className="absolute inset-x-0 top-0 h-[1060px] w-full" position="50% 50%" />
      <div className="absolute inset-x-0 top-0 h-[1060px] bg-[linear-gradient(180deg,rgb(10_31_92/0.75)_0%,rgb(10_31_92/0)_28%,rgb(10_31_92/0)_60%,rgb(10_31_92/0.85)_100%)]" />
      <div className="absolute top-[90px] left-[80px]" style={{ zoom: 1.5 }}>
        <Logo size="lg" tone="light" />
      </div>
      <span className="absolute top-[860px] left-[80px] inline-flex items-center gap-4 rounded-full bg-white/95 px-8 py-4 text-[30px] font-medium text-ink">
        <span className="h-4 w-4 rounded-full bg-blue-bright" />
        RichProff, live in class
      </span>
      <div className="absolute inset-x-0 top-[980px] bottom-0 rounded-t-[64px] bg-white px-[80px] pt-[76px]">
        <Eyebrow>{P.panels[0].eyebrow}</Eyebrow>
        <div className="mt-[28px]">
          <Headline n={1} size={104} />
        </div>
        <div className="absolute inset-x-[80px] bottom-[90px] flex items-end justify-between">
          <div className="flex flex-col gap-[36px]">
            <Pill n={1} />
            <Phone />
          </div>
          <Mark className="h-[150px] w-[150px]" />
        </div>
      </div>
    </>
  );
}

/* ───────────── 2 · Early Bird price ───────────── */
function Panel2() {
  const { normal, earlyBird, discountPercent } = site.pricing;
  return (
    <div className="absolute inset-0 bg-navy px-[80px] pt-[90px]">
      <div className="absolute inset-0 bg-[radial-gradient(70%_45%_at_100%_0%,rgb(47_123_255/0.45),transparent_70%)]" />
      <div className="relative" style={{ zoom: 1.5 }}>
        <Logo size="lg" tone="light" />
      </div>
      <div className="relative mt-[110px]">
        <Eyebrow dark>{P.panels[1].eyebrow}</Eyebrow>
        <div className="mt-[24px]">
          <Headline n={2} size={112} dark />
        </div>
        <p className="mt-[56px] text-[72px] font-medium tracking-[-0.02em] text-grey-light line-through decoration-sky decoration-[6px]">
          {naira(normal.both)}
        </p>
        <p className="text-[230px] leading-[0.92] font-semibold tracking-[-0.05em] text-white">{naira(earlyBird.both)}</p>
        <p className="mt-[24px] text-[38px] text-grey-light">
          Both courses · {naira(earlyBird.perCourse)} per course
        </p>
      </div>
      {/* 25% OFF sticker */}
      <div
        className="absolute top-[300px] right-[70px] flex h-[250px] w-[250px] -rotate-12 flex-col items-center justify-center rounded-full bg-sky text-navy"
        style={{ boxShadow: "0 0 0 12px rgb(127 184 255 / 0.25)" }}
      >
        <span className="text-[96px] leading-none font-semibold tracking-[-0.04em]">{discountPercent}%</span>
        <span className="text-[44px] leading-none font-semibold tracking-[0.12em]">OFF</span>
      </div>
      <Photo
        src="/photos/promo-theatre.jpg"
        className="absolute top-[1130px] left-[80px] h-[470px] w-[920px] rounded-[44px] border-[4px] border-sky/60"
        position="50% 60%"
      />
      <div className="absolute inset-x-[80px] bottom-[86px] flex items-end justify-between">
        <div className="flex flex-col gap-[34px]">
          <Pill n={2} dark />
          <Phone dark />
        </div>
      </div>
    </div>
  );
}

/* ───────────── 3 · Three courses ───────────── */
function Panel3() {
  return (
    <div
      className="absolute inset-0 px-[80px] pt-[90px]"
      style={{
        background:
          "radial-gradient(circle at 100% 0%, rgb(127 184 255 / 0.35) 0%, var(--ice) 24%, rgb(255 255 255 / 0) 48%), #fff",
      }}
    >
      <div style={{ zoom: 1.5 }}>
        <Logo size="lg" />
      </div>
      <div className="mt-[100px]">
        <Eyebrow>{P.panels[2].eyebrow}</Eyebrow>
        <div className="mt-[24px]">
          <Headline n={3} size={112} />
        </div>
      </div>
      <ul className="mt-[70px] flex flex-col gap-[34px]">
        {P.courses.list.map((c, i) => (
          <li
            key={c.code}
            className="flex items-center gap-[36px] rounded-[40px] border-[4px] border-ink bg-white px-[40px] py-[34px]"
            style={{ boxShadow: "10px 10px 0 var(--sky)" }}
          >
            <span
              className={`flex h-[150px] w-[150px] shrink-0 flex-col items-center justify-center rounded-[32px] ${
                ["bg-navy text-white", "bg-blue text-white", "bg-sky text-navy"][i]
              }`}
            >
              <span className="text-[26px] font-semibold tracking-[0.12em]">MTH</span>
              <span className="text-[60px] leading-none font-semibold tracking-[-0.03em]">{c.code.slice(3)}</span>
            </span>
            <span className="flex flex-col gap-[10px]">
              <span className="text-[44px] leading-[1.1] font-semibold tracking-[-0.02em]">{c.name}</span>
              <span className="text-[28px] text-grey">{c.topics}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="absolute inset-x-[80px] bottom-[86px] flex items-end justify-between">
        <div className="flex flex-col gap-[34px]">
          <Pill n={3} />
          <Phone />
        </div>
        <Photo src="/photos/promo-portrait.jpg" className="h-[200px] w-[200px] rounded-full border-[6px] border-white" position="50% 14%" />
      </div>
    </div>
  );
}

/* ───────────── 4 · His line ───────────── */
function Panel4() {
  return (
    <div className="absolute inset-0 bg-navy">
      <Photo src="/photos/promo-portrait.jpg" className="absolute inset-x-0 top-0 h-[1240px] w-full" position="50% 0%" />
      <div className="absolute inset-x-0 top-0 h-[1260px] bg-[linear-gradient(180deg,rgb(10_31_92/0.85)_0%,rgb(10_31_92/0.35)_14%,rgb(10_31_92/0)_26%,rgb(10_31_92/0)_48%,rgb(10_31_92/0.92)_82%,var(--navy)_100%)]" />
      <div className="absolute top-[90px] left-[80px]" style={{ zoom: 1.5 }}>
        <Logo size="lg" tone="light" />
      </div>
      <div className="absolute inset-x-[80px] top-[1000px]">
        <Headline n={4} size={100} dark />
        <p className="mt-[28px] text-[32px] font-semibold tracking-[0.14em] text-sky uppercase">— RichProff</p>
      </div>
      <div className="absolute inset-x-[80px] top-[1430px] flex items-center gap-[40px]">
        <div
          className="flex h-[190px] w-[170px] shrink-0 flex-col items-center justify-center rounded-[32px] bg-white"
          style={{ boxShadow: "8px 8px 0 var(--sky)" }}
        >
          <span className="text-[34px] font-semibold tracking-[0.14em] text-blue">JAN</span>
          <span className="text-[96px] leading-[0.95] font-semibold tracking-[-0.04em] text-ink">22</span>
        </div>
        <p className="text-[44px] leading-[1.2] font-medium text-white">
          Classes start
          <br />
          <span className="text-sky">22 January 2027</span>
        </p>
      </div>
      <div className="absolute inset-x-[80px] bottom-[86px] flex flex-col gap-[34px]">
        <Pill n={4} dark />
        <Phone dark />
      </div>
    </div>
  );
}

const PANELS = { 1: Panel1, 2: Panel2, 3: Panel3, 4: Panel4 } as const;

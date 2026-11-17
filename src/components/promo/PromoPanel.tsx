import type { ReactNode } from "react";
import { site } from "@/content/site";
import { Mark } from "../brand/Mark";

/**
 * A 1080×1920 promo panel (IMAGERY.md §5), styled like an app-store feature screenshot.
 * Rendered at full size on /promo for the PNG export, and scaled down in phone frames on the site.
 */
export function PromoPanel({ n }: { n: 1 | 2 | 3 | 4 }) {
  const panel = site.promo.panels[n - 1];
  return (
    <div
      data-panel={n}
      className="relative flex h-[1920px] w-[1080px] flex-col overflow-hidden bg-ink text-white"
      style={{
        backgroundImage:
          "linear-gradient(rgba(47,123,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(47,123,255,0.06) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      {/* logo */}
      <div className="flex items-center gap-5 px-[96px] pt-[120px]">
        <Mark className="h-[84px] w-[84px]" />
        <div className="flex flex-col leading-none">
          <span className="font-sans text-[30px] font-medium text-grey">School of</span>
          <span className="font-display text-[56px] font-bold tracking-[-0.035em]">MTH</span>
        </div>
      </div>

      {/* caption */}
      <h2 className="mt-[96px] px-[96px] font-display text-[112px] leading-[0.98] font-bold tracking-[-0.04em]">
        {panel.caption.map((part, i) =>
          typeof part === "string" ? (
            <span key={i}>{part}</span>
          ) : (
            <span key={i} className="text-blue">
              {part.blue}
            </span>
          ),
        )}
      </h2>

      {/* visual */}
      <div className="relative flex flex-1 items-center justify-center px-[96px]">{visuals[n]}</div>

      {/* small line + footer */}
      <div className="px-[96px] pb-[110px]">
        <p className="font-display text-[56px] font-bold tracking-[-0.03em] text-blue-soft">{panel.small}</p>
        <div className="mt-10 flex items-center justify-between border-t border-line pt-10 font-mono text-[30px] tracking-[0.06em] text-grey uppercase">
          <span>{site.promo.footer}</span>
          <span className="h-4 w-4 rounded-full bg-blue" />
        </div>
      </div>
    </div>
  );
}

const floating = [
  { g: "π", x: "8%", y: "14%", s: 90, o: 0.9 },
  { g: "∫", x: "80%", y: "6%", s: 130, o: 0.8 },
  { g: "√", x: "88%", y: "40%", s: 80, o: 0.6 },
  { g: "∑", x: "70%", y: "24%", s: 70, o: 0.5 },
  { g: "Δ", x: "12%", y: "62%", s: 64, o: 0.5 },
  { g: "∞", x: "92%", y: "66%", s: 72, o: 0.4 },
];

const topics = ["Quadratics", "Trig identities", "Logarithms", "Limits", "Differentiation", "Integration"];

const visuals: Record<1 | 2 | 3 | 4, ReactNode> = {
  1: (
    <div className="relative h-full w-full">
      <img
        src="/portrait/static.png"
        alt=""
        className="absolute bottom-[-40px] left-1/2 h-[105%] w-auto max-w-none -translate-x-1/2"
      />
      {floating.map((f) => (
        <span
          key={f.g}
          className="absolute font-mono text-blue"
          style={{ left: f.x, top: f.y, fontSize: f.s, opacity: f.o }}
        >
          {f.g}
        </span>
      ))}
    </div>
  ),
  2: (
    <div className="flex flex-col items-start">
      <span className="relative font-display text-[120px] font-bold tracking-[-0.04em] text-grey">
        ₦20,000
        <span className="absolute top-1/2 left-[-2%] h-[10px] w-[104%] -rotate-6 rounded-full bg-blue" />
      </span>
      <span className="mt-4 font-display text-[250px] leading-[0.9] font-bold tracking-[-0.05em] text-white">
        ₦15,000
      </span>
      <span className="mt-10 inline-flex h-[84px] items-center rounded-full bg-blue px-10 font-mono text-[34px] font-medium tracking-[0.08em] text-ink uppercase">
        Both courses · 25% off
      </span>
    </div>
  ),
  3: (
    <div className="grid w-full grid-cols-2 gap-6">
      {topics.map((t, i) => (
        <div
          key={t}
          className={`flex h-[200px] flex-col justify-between rounded-[40px] border p-10 ${i % 3 === 0 ? "border-blue bg-blue text-ink" : "border-line bg-ink-2 text-white"}`}
        >
          <span className="font-mono text-[28px] tracking-[0.08em] uppercase opacity-70">
            {i < 3 ? "MTH101" : "MTH102"}
          </span>
          <span className="font-display text-[50px] leading-none font-bold tracking-[-0.03em]">{t}</span>
        </div>
      ))}
    </div>
  ),
  4: (
    <div className="flex flex-col items-center">
      <div className="w-[560px] overflow-hidden rounded-[56px] border border-line bg-ink-2 text-center">
        <div className="bg-blue py-8 font-mono text-[40px] font-medium tracking-[0.16em] text-ink uppercase">
          Friday · 2027
        </div>
        <div className="py-16">
          <div className="font-display text-[260px] leading-[0.85] font-bold tracking-[-0.05em]">22</div>
          <div className="mt-6 font-display text-[110px] leading-none font-bold tracking-[-0.03em] text-blue-soft">
            JAN
          </div>
        </div>
      </div>
      <span className="mt-16 inline-flex h-[120px] items-center gap-6 rounded-full bg-blue px-16 font-sans text-[46px] font-semibold text-ink">
        Enroll now <span aria-hidden>»</span>
      </span>
    </div>
  ),
};

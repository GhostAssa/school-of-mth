import type { CSSProperties, ReactNode } from "react";
import { site } from "@/content/site";
import { naira } from "@/lib/enquiry";
import { Logo } from "../brand/Logo";
import { HeroLineArt } from "../illustration/HeroLineArt";

const OFFSETS = [0, 0.35, 0.08, 0.25];
// Each panel's pastel wash bleeds in from a different corner.
const WASH = ["100% 0%", "0% 100%", "100% 100%", "0% 0%"];

/**
 * A 1080×1920 promo panel (IMAGERY.md §7) in the minimal look: white with a pastel wash,
 * the logo, a blue eyebrow, a big staggered headline with one phrase in blue, the three-bar
 * mark, a supporting element, a solid pill with a navy offset shadow and the phone number.
 * Rendered full size on /promo for the PNG export; the site shows the exported PNGs.
 */
export function PromoPanel({ n }: { n: 1 | 2 | 3 | 4 }) {
  const panel = site.promo.panels[n - 1];
  return (
    <div
      data-panel={n}
      className="relative flex h-[1920px] w-[1080px] flex-col overflow-hidden bg-white px-[96px] pt-[110px] pb-[100px] text-ink"
      style={{
        background: `radial-gradient(circle at ${WASH[n - 1]}, rgb(127 184 255 / 0.3) 0%, var(--ice) 26%, rgb(255 255 255 / 0) 52%), #fff`,
      }}
    >
      <div style={{ zoom: 1.5 }}>
        <Logo size="lg" />
      </div>

      <p className="eyebrow mt-[100px] !text-[30px] !tracking-[0.14em] text-blue">{panel.eyebrow}</p>
      <h1 className="mt-[40px] text-[120px] leading-[1.04] font-semibold tracking-[-0.03em]">
        {panel.headline.map((line, i) => (
          <span key={i} className="block" style={{ marginLeft: `${OFFSETS[i] * 1}em` } as CSSProperties}>
            {line.map((part, j) =>
              typeof part === "string" ? (
                <span key={j}>{part}</span>
              ) : (
                <span key={j} className="text-blue">
                  {part.blue}
                </span>
              ),
            )}
          </span>
        ))}
      </h1>
      <div className="mt-[56px]">
        <svg width="120" height="54" viewBox="0 0 40 18" aria-hidden>
          {[40, 32, 24].map((w, i) => (
            <rect key={w} x="0" y={i * 7} width={w} height="4" rx="2" fill={["var(--navy)", "var(--blue-bright)", "var(--sky)"][i]} />
          ))}
        </svg>
      </div>

      <div className="flex flex-1 items-center">{visuals[n]}</div>

      <div className="flex flex-col items-start gap-[56px]">
        <span
          className="inline-flex h-[124px] items-center gap-[28px] rounded-full bg-blue px-[60px] text-[40px] font-medium tracking-[0.06em] text-white uppercase"
          style={{ boxShadow: "10px 10px 0 var(--navy)" }}
        >
          <svg width="40" height="36" viewBox="0 0 18 16" aria-hidden>
            {["var(--white)", "var(--sky)", "var(--ice)"].map((c, i) => (
              <rect key={c} x={i * 7} y="0" width="4" height="16" rx="2" fill={c} />
            ))}
          </svg>
          {panel.pill}
        </span>
        <p className="text-[34px] tracking-[0.04em] text-grey">{site.promo.footer}</p>
      </div>
    </div>
  );
}

const visuals: Record<1 | 2 | 3 | 4, ReactNode> = {
  1: <HeroLineArt crop="350 120 540 300" strokeWidth={1.3} className="w-full" />,
  2: (
    <div className="flex flex-col">
      <span className="text-[72px] font-medium tracking-[-0.02em] text-grey line-through decoration-[5px]">
        {naira(site.pricing.normal.both)}
      </span>
      <span className="text-[230px] leading-[0.95] font-semibold tracking-[-0.045em] text-ink">
        {naira(site.pricing.earlyBird.both)}
      </span>
      <span className="mt-[28px] text-[40px] text-grey">
        {`Both courses · ${naira(site.pricing.earlyBird.perCourse)} per course`}
      </span>
    </div>
  ),
  3: (
    <ul className="flex flex-wrap gap-[24px]">
      {site.promo.topics.list.map((t) => (
        <li key={t} className="rounded-full bg-ice px-[44px] py-[26px] text-[44px] leading-none font-medium tracking-[0.04em] text-blue uppercase">
          {t}
        </li>
      ))}
    </ul>
  ),
  4: (
    <div
      className="flex h-[440px] w-[420px] flex-col items-center justify-center rounded-[48px] border-[4px] border-ink bg-white"
      style={{ boxShadow: "14px 14px 0 var(--sky)" }}
    >
      <span className="text-[64px] font-semibold tracking-[0.14em] text-blue">JAN</span>
      <span className="text-[240px] leading-[0.9] font-semibold tracking-[-0.05em] text-ink">22</span>
    </div>
  ),
};

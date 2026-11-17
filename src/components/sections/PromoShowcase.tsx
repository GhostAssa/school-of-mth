"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { PromoPanel } from "../promo/PromoPanel";
import { DownloadIcon } from "../ui/Icons";
import { Reveal, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const tilt = [
  "lg:-rotate-[7deg] lg:translate-y-6",
  "lg:-rotate-[2.5deg]",
  "lg:rotate-[2.5deg]",
  "lg:rotate-[7deg] lg:translate-y-6",
];

/** Four tall phone frames; desktop fans them out and straightens on hover. Tap to download. */
export function PromoShowcase() {
  const { promo } = site;
  return (
    <section aria-labelledby="promo-title" className="section-y cv-auto overflow-hidden bg-paper">
      <div className="container-x">
        <SectionHeading id="promo-title" eyebrow={promo.eyebrow} title={promo.h2} intro={promo.intro} />
      </div>
      <Reveal
        as="ul"
        className="group/fan no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pt-4 pb-10 md:mt-20 md:scroll-px-8 md:px-8 lg:justify-center lg:gap-6 lg:overflow-visible lg:px-0"
      >
        {promo.panels.map((panel, i) => (
          <RevealItem as="li" key={i} className="w-[min(64vw,260px)] shrink-0 snap-center lg:w-[250px] xl:w-[270px]">
            <a
              href={`/promo/panel-${i + 1}.png`}
              download={`school-of-mth-${i + 1}.png`}
              aria-label={`${promo.download} — ${panel.alt}`}
              className={`group block rounded-[48px] transition-transform duration-700 ease-[var(--ease)] group-hover/fan:translate-y-0 group-hover/fan:rotate-0 ${tilt[i]}`}
            >
              <PhoneFrame n={(i + 1) as 1 | 2 | 3 | 4} />
              <span className="mt-5 flex items-center justify-center gap-2 font-mono text-[12px] tracking-[0.08em] text-grey-dark uppercase transition-colors group-hover:text-black">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-blue group-hover:text-ink">
                  <DownloadIcon size={16} />
                </span>
                {promo.download}
              </span>
            </a>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}

/** CSS phone mockup: 48px corners, thin --ink-3 bezel, a notch. The panel is scaled to fit. */
function PhoneFrame({ n }: { n: 1 | 2 | 3 | 4 }) {
  const screenRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.22);

  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 1080));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="rounded-[48px] bg-ink-3 p-[7px] shadow-[0_30px_60px_-20px_rgba(5,7,13,0.45)]">
      <div ref={screenRef} className="relative aspect-[9/16] overflow-hidden rounded-[41px] bg-ink" aria-hidden>
        <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
          <PromoPanel n={n} />
        </div>
        <span className="absolute top-2.5 left-1/2 h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-ink-3" />
      </div>
    </div>
  );
}

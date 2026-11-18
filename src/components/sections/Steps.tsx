"use client";

import { m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { ArrowRight } from "../ui/Icons";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Eyebrow, TwoToneText } from "../ui/Text";
import { ThreeBars } from "../ui/ThreeBars";

/**
 * Steps (DESIGN.md §3.5): a hairline list of five steps. Whichever step crosses the vertical
 * centre of the viewport becomes a filled --sky card; the card glides between steps with a
 * shared layout animation (300ms). Only one is active at a time.
 */
export function Steps() {
  const { eyebrow, h2, items, after } = site.steps;
  const [active, setActive] = useState(-1);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // A zero-height band at the viewport's vertical centre.
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="wash wash-tr section-y">
      <div className="container-x">
        <Eyebrow>{eyebrow}</Eyebrow>
        <StaggerHeading lines={h2} className="h2 text-ink" />

        <ol className="mt-14 max-w-[760px] lg:mt-20">
          {items.map((step, i) => {
            const isActive = active === i;
            return (
              <li
                key={step.num}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-index={i}
                aria-current={isActive ? "step" : undefined}
                className={`relative border-b px-6 py-7 transition-colors duration-300 md:px-7 ${isActive ? "border-transparent" : "border-line"}`}
              >
                {isActive && (
                  <m.div
                    layoutId="step-card"
                    aria-hidden
                    className="absolute inset-0 -z-1 rounded-[20px] bg-sky"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                <p className={`eyebrow transition-colors duration-300 ${isActive ? "text-ink" : "text-grey"}`}>
                  Step <span className="font-mono">{step.num}</span>
                </p>
                <h3 className="h3 mt-3 flex items-center gap-3 text-ink">
                  {step.title}
                  <ArrowRight
                    size={22}
                    className={`shrink-0 transition-colors duration-300 ${isActive ? "text-navy" : "text-blue"}`}
                  />
                </h3>
                <p className={`mt-2 transition-colors duration-300 ${isActive ? "text-ink" : "text-grey"}`}>{step.body}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 flex items-end justify-between gap-8 lg:mt-20">
          <TwoToneText text={after} className="max-w-[560px] text-[19px] leading-snug font-semibold lg:text-[21px]" />
          <ThreeBars size="divider" className="shrink-0" />
        </div>
      </div>
    </section>
  );
}

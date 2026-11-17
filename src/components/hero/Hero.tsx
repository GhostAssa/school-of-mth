"use client";

import { m } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { EASE, useReducedMotion } from "@/lib/useReducedMotion";
import { Button } from "../ui/Button";
import { PortraitStage } from "./PortraitStage";
import { ScrambleText } from "./ScrambleText";

/**
 * Light hero with huge tight display type; the particle portrait fills the right 55%
 * on desktop (lower half on mobile) and bleeds ~120px into the next section.
 * The h1 paints immediately (it's the LCP element); the rest rises in.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { hero } = site;
  const [code1, code2] = hero.h1.codes;

  const rise = (i: number) => ({
    // Transform only: hero copy is never invisible, so it can count as LCP straight away.
    initial: reduced ? false : { y: 24 },
    animate: { y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: 0.15 + i * 0.08 },
  });

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative bg-paper">
      <div className="container-x relative z-20 pt-[156px] md:pt-[188px] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pt-[200px] lg:pb-[160px]">
        <m.p {...rise(0)} className="label mb-6 text-grey-dark md:mb-8">
          {hero.eyebrow}
        </m.p>
        <h1 id="hero-title" className="display-xl max-w-[11ch] text-black lg:max-w-none">
          <span className="block text-grey-dark">{hero.h1.muted}</span>
          <span className="block">
            <ScrambleText text={code1} delay={300} /> &amp; <ScrambleText text={code2} delay={480} />,
          </span>
          <span className="block">{hero.h1.line3}</span>
        </h1>
        <m.p {...rise(1)} className="body-l mt-6 max-w-[520px] text-grey-dark md:mt-8">
          {hero.sub}
        </m.p>
        <m.div {...rise(2)} className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
          <Button href={site.contact.whatsapp} avatar className="max-[400px]:text-[13.5px]">
            {hero.primaryCta}
          </Button>
          <Button href="#courses" variant="secondary">
            {hero.secondaryCta}
          </Button>
        </m.div>
      </div>

      {/* Particle portrait: in flow on mobile, absolutely on the right on desktop. */}
      <div className="relative -mt-12 h-[min(118vw,640px)] md:-mt-4 lg:absolute lg:mt-0 lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[55%]">
        <div className="pointer-events-none absolute inset-x-0 top-0 -bottom-[120px] z-10">
          <PortraitStage heroRef={ref} />
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { EASE, useReducedMotion } from "@/lib/useReducedMotion";
import { ScrambleText } from "../hero/ScrambleText";
import { Button } from "../ui/Button";
import { Reveal, RevealItem } from "../ui/Reveal";

const STAGGER = 0.12;
const SLIDE = 0.8;

/**
 * Full-bleed oversized type break. Lines slide up from a mask (120ms stagger), then a
 * one-off 250ms RGB-split glitch with a scramble, then settle.
 */
export function BigType() {
  const { bigType } = site;
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduced = useReducedMotion();
  const [glitch, setGlitch] = useState(false);
  const [scrambleOn, setScrambleOn] = useState(false);

  useEffect(() => {
    if (!inView || reduced) return;
    const settle = (bigType.lines.length - 1) * STAGGER * 1000 + SLIDE * 1000;
    const t1 = window.setTimeout(() => setScrambleOn(true), settle - 350);
    const t2 = window.setTimeout(() => setGlitch(true), settle);
    const t3 = window.setTimeout(() => setGlitch(false), settle + 300);
    return () => [t1, t2, t3].forEach(window.clearTimeout);
  }, [inView, reduced, bigType.lines.length]);

  return (
    <section aria-labelledby="bigtype-title" className="section-y overflow-hidden bg-ink text-white">
      <div className="container-x">
        <h2 ref={ref} id="bigtype-title" className={`display-break text-center ${glitch ? "is-glitching" : ""}`}>
          {bigType.lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="relative block"
                initial={reduced ? { opacity: 0 } : { y: "105%" }}
                animate={inView ? (reduced ? { opacity: 1 } : { y: "0%" }) : undefined}
                transition={{ duration: reduced ? 0.4 : SLIDE, ease: EASE, delay: reduced ? 0 : i * STAGGER }}
              >
                <ScrambleText text={line} trigger={scrambleOn} delay={i * 60} duration={600} />
                <span aria-hidden className="glitch-layer text-blue">
                  {line}
                </span>
                <span aria-hidden className="glitch-layer glitch-b text-blue-soft">
                  {line}
                </span>
              </motion.span>
            </span>
          ))}
        </h2>

        <Reveal className="mx-auto mt-16 grid max-w-[1100px] items-end gap-8 md:mt-24 md:grid-cols-[1fr_auto] md:gap-16">
          <RevealItem as="p" className="body-l max-w-[560px] text-grey">
            {bigType.paragraph}
          </RevealItem>
          <RevealItem>
            <Button href={site.contact.whatsapp} surface="dark">
              {bigType.cta}
            </Button>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}

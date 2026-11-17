"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import { EASE, useReducedMotion } from "@/lib/useReducedMotion";
import { Reveal, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** Four numbered steps; each top border fills with blue, left to right, as it enters. */
export function Process() {
  const { process: p } = site;
  const reduced = useReducedMotion();
  return (
    <section id="process" aria-labelledby="process-title" className="section-y bg-paper">
      <div className="container-x">
        <SectionHeading id="process-title" eyebrow={p.eyebrow} title={p.h2} />
        <Reveal as="ol" className="mt-14 grid gap-10 md:mt-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {p.steps.map((step, i) => (
            <RevealItem as="li" key={step.num} className="relative pt-8">
              <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-black/[0.12]" />
              <motion.span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left bg-blue"
                initial={{ scaleX: reduced ? 1 : 0, opacity: reduced ? 0 : 1 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: reduced ? 0.4 : 1.1, ease: EASE, delay: reduced ? 0 : i * 0.12 }}
              />
              <span className="step-num flex items-center gap-2 text-grey-dark">
                <span aria-hidden className="h-1.5 w-1.5 bg-blue" />
                {step.num}
              </span>
              <h3 className="h3 mt-8 text-black md:mt-12">{step.title}</h3>
              <p className="mt-3 max-w-[300px] text-grey-dark">{step.body}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

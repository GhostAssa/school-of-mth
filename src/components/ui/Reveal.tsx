"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { EASE, useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Section reveal (DESIGN.md §4): children fade and rise 24px, staggered 80ms,
 * once at 20% visibility. Reduced motion: a plain fade.
 */
export function Reveal({
  children,
  className,
  as = "div",
  stagger = 0.08,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "section" | "header";
  stagger?: number;
  delay?: number;
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "p" | "span" | "h2" | "article";
  id?: string;
}) {
  const reduced = useReducedMotion();
  const variants: Variants = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      };
  const Tag = motion[as];
  return (
    <Tag id={id} className={className} variants={variants}>
      {children}
    </Tag>
  );
}

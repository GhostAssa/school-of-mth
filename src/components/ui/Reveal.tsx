"use client";

import { m, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/lib/useReducedMotion";

/**
 * Section reveal (DESIGN.md §4): children fade and rise 16px over 600ms, staggered 70ms,
 * once at 15% visibility. `data-reveal` lets CSS show the final state when paused / no JS.
 */
export function Reveal({
  children,
  className,
  as = "div",
  stagger = 0.07,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
  stagger?: number;
}) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Tag>
  );
}

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "p" | "article";
}) {
  const Tag = m[as];
  return (
    <Tag data-reveal="" className={className} variants={item}>
      {children}
    </Tag>
  );
}

"use client";

import { m, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Heading that fills from --grey-light to --sky, left to right, as it scrolls through the
 * viewport (DESIGN.md §3.4). CSS `animation-timeline: view()` where supported; otherwise a
 * Framer `useScroll`-driven background-position (CLAUDE.md §6). Paused / reduced motion:
 * fully filled (handled in globals.css).
 */
export function FillText({ children, className = "" }: { children: string; className?: string }) {
  const [cssTimeline, setCssTimeline] = useState(true);

  useEffect(() => {
    setCssTimeline(typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()"));
  }, []);

  if (cssTimeline) {
    return (
      <h3 data-css="" className={`fill-text ${className}`}>
        {children}
      </h3>
    );
  }
  return <ScrollFill className={className}>{children}</ScrollFill>;
}

function ScrollFill({ children, className }: { children: string; className: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  // Same range as the CSS version: from 30% into entry until the heading is 55% through.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.4"] });
  const x = useTransform(scrollYProgress, [0, 1], [100, 0], { clamp: true });
  const backgroundPosition = useMotionTemplate`${x}% 0`;
  return (
    <m.h3 ref={ref} className={`fill-text ${className}`} style={{ backgroundPosition }}>
      {children}
    </m.h3>
  );
}

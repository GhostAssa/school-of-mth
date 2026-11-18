"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { useAnimationsPaused } from "@/lib/animationsPaused";

// domMax (layout + shared layoutId animations for the step card and builder tiles)
// is loaded after hydration, so it never sits in the critical JS.
const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);

/**
 * Lightweight framer-motion: components use `m.*`. When animations are paused,
 * transform and layout animations snap to their final state (DESIGN.md §4).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const paused = useAnimationsPaused();
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion={paused ? "always" : "never"}>{children}</MotionConfig>
    </LazyMotion>
  );
}

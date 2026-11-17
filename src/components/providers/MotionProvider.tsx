"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Lightweight framer-motion: components use `m.*` and only the `domAnimation`
 * feature set (animate, variants, exit, in-view, gestures) is bundled.
 * `strict` throws in dev if a full `motion.*` component sneaks back in.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

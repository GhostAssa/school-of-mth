"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useReducedMotionResolved } from "@/lib/useReducedMotion";

/** Lenis smooth scroll at lerp 0.1; off for reduced motion. Anchor links scroll smoothly too. */
export function LenisProvider() {
  const reduced = useReducedMotionResolved();

  useEffect(() => {
    if (reduced !== false) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -96 } });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
}

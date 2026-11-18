"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useAnimationsPausedResolved } from "@/lib/animationsPaused";

/** Lenis smooth scroll at lerp 0.1. Off while animations are paused (incl. reduced motion). */
export function LenisProvider() {
  const paused = useAnimationsPausedResolved();

  useEffect(() => {
    if (paused !== false) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -88 } });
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
  }, [paused]);

  return null;
}

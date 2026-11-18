"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/content/site";
import { useAnimationsPausedResolved } from "@/lib/animationsPaused";
import { PlaceholderBadge } from "./Text";

/** Counts up once on view over 1.4s, unless animations are paused. SSR shows the final value. */
export function StatCounter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const paused = useAnimationsPausedResolved();
  const [value, setValue] = useState(stat.value);
  const armed = useRef(false);

  // Once we know motion is allowed and the stat is still off-screen, reset to 0 and wait.
  useEffect(() => {
    if (paused === false && !armed.current && !inView) {
      armed.current = true;
      setValue(0);
    }
  }, [paused, inView]);

  useEffect(() => {
    if (!inView || !armed.current) return;
    if (paused) {
      setValue(stat.value);
      return;
    }
    const controls = animate(0, stat.value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, paused, stat.value]);

  return (
    <div ref={ref} className="flex flex-col gap-3">
      <p className="stat text-ink tabular-nums">
        <span className="sr-only">
          {stat.value}
          {stat.suffix}
        </span>
        <span aria-hidden>
          {value}
          {stat.suffix}
        </span>
      </p>
      <p className="meta text-grey">
        {stat.label}
        <PlaceholderBadge show={!!stat.placeholder} />
      </p>
    </div>
  );
}

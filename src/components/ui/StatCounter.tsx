"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/content/site";
import { useReducedMotionResolved } from "@/lib/useReducedMotion";
import { PlaceholderBadge } from "./PlaceholderBadge";

/** Counts up from 0 when scrolled into view (1.6s, ease-out). SSR shows the final value. */
export function StatCounter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotionResolved();
  const [text, setText] = useState(stat.display);
  const armed = useRef(false);

  // Once we know motion is allowed, reset to 0 (still below the fold) and wait for view.
  useEffect(() => {
    if (reduced === false && !armed.current && !inView) {
      armed.current = true;
      setText(format(0, stat));
    }
  }, [reduced, inView, stat]);

  useEffect(() => {
    if (!inView || !armed.current) return;
    const controls = animate(0, stat.value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setText(format(v, stat)),
    });
    return () => controls.stop();
  }, [inView, stat]);

  return (
    <div ref={ref} className="flex flex-col gap-3 px-4 py-8 md:px-8 lg:py-2">
      <p className="stat text-white tabular-nums">
        <span className="sr-only-text">{stat.display}</span>
        <span aria-hidden>{text}</span>
      </p>
      <p className="label text-grey">
        {stat.label} <PlaceholderBadge show={!!stat.placeholder} />
      </p>
    </div>
  );
}

function format(v: number, stat: Stat) {
  return `${v.toFixed(stat.decimals)}${stat.suffix}`;
}

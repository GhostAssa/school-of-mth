"use client";

import { useEffect, useState } from "react";
import { scramble } from "@/lib/scramble";
import { useReducedMotionResolved } from "@/lib/useReducedMotion";

type Props = {
  text: string;
  /** Start automatically on mount (hero) or when `trigger` flips true (big type). */
  trigger?: boolean;
  delay?: number;
  duration?: number;
  className?: string;
};

/**
 * Characters cycle through maths glyphs and digits, then lock in left to right.
 * Each character keeps the width of its final glyph, so nothing shifts while it runs.
 * Screen readers get the plain text; reduced motion skips the effect entirely.
 */
export function ScrambleText({ text, trigger = true, delay = 250, duration = 900, className = "" }: Props) {
  const reduced = useReducedMotionResolved();
  const [chars, setChars] = useState<string[] | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduced !== false || !trigger || done) return;
    let cancel = () => {};
    const id = window.setTimeout(() => {
      cancel = scramble(text, {
        duration,
        onFrame: (c, locked) => setChars(locked >= text.length ? null : c),
        onDone: () => setDone(true),
      });
    }, delay);
    return () => {
      window.clearTimeout(id);
      cancel();
    };
  }, [reduced, trigger, done, text, delay, duration]);

  return (
    <span className={`relative inline-block whitespace-nowrap ${className}`}>
      <span className="sr-only-text">{text}</span>
      <span aria-hidden>
        {[...text].map((c, i) => {
          const shown = chars?.[i] ?? c;
          const scrambling = shown !== c;
          return (
            <span key={i} className="relative inline-block">
              <span className={scrambling ? "invisible" : undefined}>{c}</span>
              {scrambling && (
                <span className="absolute inset-0 flex items-center justify-center text-blue">{shown}</span>
              )}
            </span>
          );
        })}
      </span>
    </span>
  );
}

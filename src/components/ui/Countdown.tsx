"use client";

import { getCountdown, useNow } from "@/lib/countdown";

/**
 * `DDd HHh MMm` in mono, updated every 60s (DESIGN.md §2).
 * Labelled "Early Bird" before the deadline and "Classes start" after it.
 */
export function Countdown({ className = "", showLabel = true }: { className?: string; showLabel?: boolean }) {
  const now = useNow();
  const c = getCountdown(now);
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      {showLabel && <span className="eyebrow text-grey">{c.label}</span>}
      <span className="font-mono text-[14px] font-medium tracking-[0.02em] text-ink tabular-nums" aria-hidden>
        {c.text}
      </span>
      <span className="sr-only">{c.spoken}</span>
    </span>
  );
}

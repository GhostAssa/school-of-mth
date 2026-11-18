import { getCountdown } from "@/lib/dates";

/**
 * `DDd HHh MMm` in mono (DESIGN.md §2). The caller passes `now` from `useNow()` (ticks every
 * 60s). Labelled "Early Bird" before the deadline and "Classes start" after it, unless
 * `label` overrides it.
 */
export function Countdown({ now, label, className = "" }: { now: number; label?: string; className?: string }) {
  const c = getCountdown(now);
  return (
    <p className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="eyebrow text-grey">{label ?? c.label}</span>
      <span className="font-mono text-[14px] font-medium tracking-[0.02em] text-ink tabular-nums" aria-hidden>
        {c.text}
      </span>
      <span className="sr-only">{c.spoken}</span>
    </p>
  );
}

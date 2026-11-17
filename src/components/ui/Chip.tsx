import type { ReactNode } from "react";

type Props = { children: ReactNode; surface?: "light" | "dark"; accent?: boolean; className?: string };

/** Small mono pill tag. Accent = blue chip (course codes on primary cards, discount). */
export function Chip({ children, surface = "light", accent = false, className = "" }: Props) {
  const tone = accent
    ? "bg-blue text-ink"
    : surface === "light"
      ? "bg-paper-2 text-black"
      : "bg-ink-3 text-blue-soft";
  return (
    <span
      className={`inline-flex h-7 items-center rounded-full px-3 font-mono text-[11px] font-medium uppercase tracking-[0.08em] ${tone} ${className}`}
    >
      {children}
    </span>
  );
}

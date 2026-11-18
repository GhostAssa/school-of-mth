"use client";

import { useEffect, useRef, useState } from "react";

/** Per-line horizontal nudge in em (DESIGN.md §1). Mobile halves it in CSS. */
const OFFSETS = [0, 0.35, 0.08, 0.25];

type Props = {
  lines: readonly string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** `load` plays on first paint (hero); `view` waits until scrolled into view. */
  trigger?: "load" | "view";
  id?: string;
};

/**
 * Staggered headline (DESIGN.md §1, §4). Screen readers get the full sentence via
 * aria-label; the visual lines are aria-hidden spans, each nudged and faded up in turn.
 */
export function StaggerHeading({ lines, as: Tag = "h2", className = "", trigger = "view", id }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (trigger !== "view" || !ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [trigger]);

  return (
    <Tag
      ref={ref}
      id={id}
      aria-label={lines.join(" ")}
      className={`stagger ${trigger === "load" ? "stagger-load" : ""} ${className}`}
      data-armed={trigger === "view" ? "" : undefined}
      data-in={inView ? "" : undefined}
    >
      {lines.map((line, i) => (
        <span
          key={line}
          aria-hidden
          className="stagger-line"
          style={{ "--o": OFFSETS[i % OFFSETS.length], "--i": i } as React.CSSProperties}
        >
          {line}
        </span>
      ))}
    </Tag>
  );
}

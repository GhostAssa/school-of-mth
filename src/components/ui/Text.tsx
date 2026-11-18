import type { ReactNode } from "react";
import type { TwoTone } from "@/content/site";

/** Small letter-spaced uppercase label above every section heading (DESIGN.md §2). */
export function Eyebrow({ children, dark, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  return <p className={`eyebrow mb-5 ${dark ? "text-sky" : "text-blue"} ${className}`}>{children}</p>;
}

/** Lead sentence in ink, the rest in grey, same paragraph, same size (DESIGN.md §1). */
export function TwoToneText({
  text,
  dark,
  className = "",
  as: Tag = "p",
}: {
  text: TwoTone;
  dark?: boolean;
  className?: string;
  as?: "p" | "span" | "h2";
}) {
  return (
    <Tag className={className}>
      <span className={dark ? "text-white" : "text-ink"}>{text.lead}</span>
      {text.rest && (
        <>
          {" "}
          <span className={dark ? "text-grey-light" : "text-grey"}>{text.rest}</span>
        </>
      )}
    </Tag>
  );
}

/** --ice pill with --blue uppercase text (DESIGN.md §2). */
export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-ice px-3 py-1.5 text-[12px] leading-none font-medium tracking-[0.06em] text-blue uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/** White card, 1px --line border, radius 20px, padding 28px; border turns --sky on hover. */
export function Card({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag className={`rounded-[20px] border border-line bg-white p-7 transition-colors duration-300 hover:border-sky ${className}`}>
      {children}
    </Tag>
  );
}

/**
 * Dev-only marker on unconfirmed content.
 * `process.env.NODE_ENV` is inlined at build time, so production renders nothing.
 */
export function PlaceholderBadge({ show = true, className = "" }: { show?: boolean; className?: string }) {
  if (process.env.NODE_ENV === "production" || !show) return null;
  return (
    <span
      title="Placeholder content: replace in src/content/site.ts"
      className={`pointer-events-none ml-2 inline-flex h-5 items-center rounded-full border border-dashed border-current px-2 align-middle font-mono text-[9px] tracking-[0.08em] uppercase opacity-60 ${className}`}
    >
      placeholder
    </span>
  );
}

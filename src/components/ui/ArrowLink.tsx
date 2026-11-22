import type { ReactNode } from "react";
import { LongArrow } from "./Icons";

/** Uppercase link followed by a long arrow that slides 4px right on hover (DESIGN.md §2). */
export function ArrowLink({
  href,
  children,
  className = "",
  download,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  download?: string;
  ariaLabel?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      download={download}
      aria-label={ariaLabel}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      className={`arrow-link btn-label inline-flex min-h-11 items-center gap-3 text-ink ${className}`}
    >
      <span>{children}</span>
      <LongArrow className="arrow" />
    </a>
  );
}

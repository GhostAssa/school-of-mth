import type { ReactNode } from "react";
import { ThreeBars } from "./ThreeBars";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "outline" | "solid";
  /** Renders a non-interactive pill (e.g. an expired offer). */
  disabled?: boolean;
  className?: string;
};

/**
 * Pill with a solid offset shadow (DESIGN.md §2).
 * Outline (nav): white, ink border, sky shadow. Solid (primary CTA): blue, navy shadow.
 */
export function PillButton({ href, children, variant = "solid", disabled, className = "" }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      role={disabled ? "link" : undefined}
      target={external && !disabled ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      className={`pill btn-label ${variant === "solid" ? "pill-solid" : "pill-outline"} ${className}`}
    >
      <ThreeBars animated={!disabled} tone={variant === "solid" ? "light" : "brand"} />
      <span>{children}</span>
    </a>
  );
}

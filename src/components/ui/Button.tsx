import type { ReactNode } from "react";
import { ChevronsIcon } from "./Icons";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  /** The section background the button sits on. */
  surface?: "light" | "dark";
  avatar?: boolean;
  className?: string;
  size?: "md" | "sm";
  ariaLabel?: string;
};

/**
 * Pill button (DESIGN.md §2). Primary: ink on light sections, electric blue on dark.
 * Ends with a » chevron that slides 4px right on hover; optional RichProff avatar.
 */
export function Button({
  href,
  children,
  variant = "primary",
  surface = "light",
  avatar = false,
  className = "",
  size = "md",
  ariaLabel,
}: Props) {
  const external = href.startsWith("http");
  const tone =
    variant === "primary"
      ? surface === "light"
        ? "bg-ink text-white hover:bg-ink-3"
        : "bg-blue text-ink hover:bg-blue-bright shadow-[var(--glow)]"
      : surface === "light"
        ? "border border-black/20 text-black hover:border-black hover:bg-black/[0.03]"
        : "border border-white/25 text-white hover:border-white hover:bg-white/[0.04]";
  const height = size === "md" ? "h-14 text-[15px] md:text-base" : "h-11 text-sm";
  const pad = avatar ? "pl-5 pr-1.5 min-[400px]:pl-6 min-[400px]:pr-2 md:pl-7" : size === "md" ? "px-6 md:px-7" : "px-5";

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group/btn inline-flex shrink-0 items-center gap-2 min-[400px]:gap-3 rounded-full font-medium transition-colors duration-300 ${height} ${pad} ${tone} ${className}`}
    >
      <span className="whitespace-nowrap">{children}</span>
      <ChevronsIcon
        size={16}
        className="transition-transform duration-300 ease-[var(--ease)] group-hover/btn:translate-x-1"
      />
      {avatar && (
        <img
          src="/brand/avatar.png"
          alt=""
          width={40}
          height={40}
          className="ml-1 h-10 w-10 rounded-full object-cover ring-2 ring-white/15"
        />
      )}
    </a>
  );
}

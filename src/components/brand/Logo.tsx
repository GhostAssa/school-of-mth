import { Mark } from "./Mark";

type Props = { tone?: "dark" | "light"; className?: string; size?: "sm" | "md" | "lg" };

const sizes = {
  sm: { mark: "h-8 w-8", top: "text-[10px]", bottom: "text-[19px]" },
  md: { mark: "h-10 w-10", top: "text-[12px]", bottom: "text-[24px]" },
  lg: { mark: "h-16 w-16", top: "text-[19px]", bottom: "text-[38px]" },
};

/**
 * Mark + two-line wordmark. `tone="dark"` = for dark backgrounds (white MTH),
 * `tone="light"` = for light backgrounds (black MTH).
 */
export function Logo({ tone = "dark", className = "", size = "md" }: Props) {
  const s = sizes[size];
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Mark className={`${s.mark} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span className={`font-sans font-medium ${s.top} ${tone === "dark" ? "text-grey" : "text-grey-dark"}`}>
          School of
        </span>{" "}
        <span
          className={`font-display font-bold tracking-[-0.035em] ${s.bottom} ${tone === "dark" ? "text-white" : "text-black"}`}
        >
          MTH
        </span>
      </span>
    </span>
  );
}

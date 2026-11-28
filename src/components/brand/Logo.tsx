import { Mark } from "./Mark";

const sizes = {
  sm: { mark: "h-9 w-9", top: "text-[11px]", bottom: "text-[21px]" },
  md: { mark: "h-10 w-10", top: "text-[12.5px]", bottom: "text-[23px]" },
  lg: { mark: "h-16 w-16", top: "text-[20px]", bottom: "text-[37px]" },
};

/**
 * Crest mark + two-line wordmark (IMAGERY.md §1): "School of" in Poppins 400 grey at 0.55×,
 * above "MTH" in Poppins 600 ink. The mark is as tall as both lines.
 */
export function Logo({
  className = "",
  size = "md",
  tone = "dark",
}: {
  className?: string;
  size?: keyof typeof sizes;
  /** `light` = for dark/photo backgrounds (white wordmark). */
  tone?: "dark" | "light";
}) {
  const s = sizes[size];
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Mark className={`${s.mark} shrink-0`} />
      <span translate="no" className="flex flex-col leading-none whitespace-nowrap">
        <span className={`font-normal ${tone === "light" ? "text-white/85" : "text-grey"} ${s.top}`}>School of</span>{" "}
        <span className={`-mt-px font-semibold tracking-[-0.02em] ${tone === "light" ? "text-white" : "text-ink"} ${s.bottom}`}>MTH</span>
      </span>
    </span>
  );
}

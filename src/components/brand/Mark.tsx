/**
 * The School of MTH mark: a navy school crest with a sky keyline, holding a white R
 * (for RichProff) whose leg kicks out in sky blue. viewBox 0 0 100 100.
 * Keep in sync with MARK in scripts/brand.mjs.
 */
export function Mark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M50 4 L90 16 V48 C90 72 72 88 50 96 C28 88 10 72 10 48 V16 Z" fill="var(--navy)" />
      <path
        d="M50 10 L84 20 V48 C84 68 69 82 50 89 C31 82 16 68 16 48 V20 Z"
        fill="none"
        stroke="var(--sky)"
        strokeWidth={2}
        opacity={0.55}
      />
      <path
        d="M37 71 V31 H51.5 A11.5 11.5 0 0 1 51.5 54 H37"
        fill="none"
        stroke="var(--white)"
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M50 54 L65 71" fill="none" stroke="var(--sky)" strokeWidth={9} strokeLinecap="round" />
    </svg>
  );
}

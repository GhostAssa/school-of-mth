import { StarIcon } from "./Icons";

/** Five stars: `value` of them in --blue, the rest in --line. Decorative: pair with a text rating. */
export function Stars({ size = 16, value = 5, className = "" }: { size?: number; value?: number; className?: string }) {
  const filled = Math.round(value);
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} size={size} className={i < filled ? "text-blue" : "text-line"} />
      ))}
    </span>
  );
}

const FILLS = ["bg-sky text-ink", "bg-ice text-blue", "bg-navy text-white"] as const;

/** Circle with initials; fills cycle sky → ice → navy by `index` (DESIGN.md §2). */
export function InitialAvatar({
  name = "",
  initials: given,
  index = 0,
  size = 44,
  className = "",
}: {
  name?: string;
  /** Use when the initials can't be derived from the name (e.g. RichProff → RP). */
  initials?: string;
  index?: number;
  size?: number;
  className?: string;
}) {
  const initials =
    given ??
    name
    .replace(/[^A-Za-z ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${FILLS[index % 3]} ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
    >
      {initials}
    </span>
  );
}

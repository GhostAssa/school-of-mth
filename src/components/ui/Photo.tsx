import { InitialAvatar } from "./Badges";
import { Chip } from "./Text";
import { ThreeBars } from "./ThreeBars";

/** A processed photo from scripts/photos.mjs: `<src>.avif|.webp|.jpg`, lazy below the fold. */
export function Photo({
  src,
  alt,
  className = "",
  width,
  height,
  eager,
}: {
  src: string;
  alt: string;
  className?: string;
  width: number;
  height: number;
  /** Above the fold: load immediately. */
  eager?: boolean;
}) {
  return (
    <picture>
      <source srcSet={`${src}.avif`} type="image/avif" />
      <source srcSet={`${src}.webp`} type="image/webp" />
      <img src={`${src}.jpg`} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async" className={className} />
    </picture>
  );
}

const GLYPHS = {
  // ∫, Δ, √ drawn as single line-art strokes on a 100×100 grid.
  integral: "M62 14c-8-6-17-2-17 8v56c0 10-9 14-17 8",
  delta: "M50 18 82 80H18Z",
  root: "M14 56l12 16 22-52h38",
};
const ORDER = ["integral", "delta", "root"] as const;

/**
 * Missing-photo card (IMAGERY.md §4): --panel fill, a faint 24px graph-paper grid,
 * one large line-art maths glyph in --sky and a "Photo coming soon" chip.
 */
export function PhotoPlaceholder({ index = 0, label, className = "" }: { index?: number; label: string; className?: string }) {
  const glyph = GLYPHS[ORDER[index % ORDER.length]];
  return (
    <div
      role="img"
      aria-label={`${label}: photo coming soon`}
      className={`relative flex items-center justify-center overflow-hidden bg-panel ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <svg viewBox="0 0 100 100" className="h-[46%] w-auto" aria-hidden>
        <path
          d={glyph}
          fill="none"
          stroke="var(--sky)"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <Chip className="absolute bottom-4 left-4">Photo coming soon</Chip>
    </div>
  );
}

/** Missing tutor photo (IMAGERY.md §4): --panel 4:5 with a 120px "RP" avatar and the bars. */
export function TutorPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Photo of RichProff coming soon"
      className={`flex flex-col items-center justify-center gap-6 bg-panel ${className}`}
    >
      <InitialAvatar initials="RP" size={120} index={0} />
      <ThreeBars size="divider" />
    </div>
  );
}

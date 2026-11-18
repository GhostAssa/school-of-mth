type Props = {
  orientation?: "vertical" | "horizontal";
  /** Vertical: icon = 16px tall, divider = 32px tall. */
  size?: "icon" | "divider";
  /** Equaliser pulse (buttons only). Stops when animations are paused. */
  animated?: boolean;
  /** `light` = white / sky / ice, for the solid blue pill. */
  tone?: "brand" | "light";
  className?: string;
};

const TONES = {
  brand: ["var(--navy)", "var(--blue-bright)", "var(--sky)"],
  light: ["var(--white)", "var(--sky)", "var(--ice)"],
} as const;

/** The three-bar motif (IMAGERY.md §6): navy, blue-bright, sky. */
export function ThreeBars({ orientation = "vertical", size = "icon", animated = false, tone = "brand", className }: Props) {
  const colors = TONES[tone];
  if (orientation === "horizontal") {
    return (
      <svg width="40" height="18" viewBox="0 0 40 18" aria-hidden className={className}>
        {[40, 32, 24].map((w, i) => (
          <rect key={w} x="0" y={i * 7} width={w} height="4" rx="2" fill={colors[i]} />
        ))}
      </svg>
    );
  }
  const h = size === "icon" ? 16 : 32;
  return (
    <svg width="18" height={h} viewBox={`0 0 18 ${h}`} aria-hidden className={className}>
      <g className={animated ? "eq" : undefined}>
        {colors.map((c, i) => (
          <rect key={c} x={i * 7} y="0" width="4" height={h} rx="2" fill={c} />
        ))}
      </g>
    </svg>
  );
}

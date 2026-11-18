import type { CSSProperties } from "react";
import { site } from "@/content/site";

/**
 * Hero line art (IMAGERY.md §2): an original, hand-authored panorama of a campus that turns
 * into mathematics. Stroke only, no fills. Inline (no network request), rendered on the server.
 *
 * One 1440×450 (3.2:1) composition. On mobile the frame is 1.6:1 and `xMidYMax slice`
 * crops it to the centre: the axis, parabola-hill and clock tower (x 360–1080).
 *
 * Every stroke draws itself in (CSS stroke-dashoffset, pathLength 1), staggered left to right
 * over 2.4s. Idle loops: the chalkboard sine redraws, the compass leg swings, the clock's
 * minute hand turns, the symbols bob. All stop when animations are paused.
 */

type Tone = "sky" | "blue" | "navy" | "cloud" | "grid";
type Stroke = { d: string; t: Tone; x?: number; cls?: string };

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

const GROUND = 410;

// Coordinate grid fading in from the left (stroke gradient, userSpaceOnUse).
const grid: Stroke[] = [
  ...Array.from({ length: 12 }, (_, i) => ({ d: `M${80 + i * 40} 190V${GROUND}`, t: "grid" as const, x: 80 + i * 40 })),
  ...Array.from({ length: 5 }, (_, i) => ({ d: `M40 ${210 + i * 40}H540`, t: "grid" as const, x: 40 })),
];

const strokes: Stroke[] = [
  // 1. Clouds (open loops). A tiny π hides in the first.
  { d: "M88 116c-8-20 14-34 32-26 4-24 46-30 56-6 14-10 38-4 36 14 20 0 30 12 22 20", t: "cloud", x: 90 },
  { d: "M150 98h20M155 98v13M165 98v11q0 3 3 2", t: "cloud", x: 150 },
  { d: "M598 64c-4-14 12-22 24-16 6-14 30-14 34 2 12-2 22 6 18 16", t: "cloud", x: 600 },
  { d: "M1128 98c-8-18 12-32 30-24 6-26 50-28 58-4 16-8 40 0 36 18 18 2 24 14 16 20", t: "cloud", x: 1130 },

  // 2. Axes and the parabola that becomes a hill.
  { d: "M440 404V172M433 181l7-10 7 10", t: "blue", x: 430 },
  { d: "M300 380H660M651 373l10 7-10 7", t: "blue", x: 300 },
  {
    d: "M380 260Q440 500 500 260C512 212 540 190 580 192C640 196 690 330 760 410",
    t: "blue",
    x: 380,
  },

  // 3. Clock tower + lecture theatre.
  { d: "M785 410V215H835V410", t: "navy", x: 785 },
  { d: "M776 215L810 152L844 215ZM810 152V134", t: "navy", x: 800 },
  { d: "M781 270H839M802 292v24M818 292v24M800 410v-24a10 10 0 0 1 20 0v24", t: "navy", x: 790 },
  { d: circle(810, 244, 15), t: "blue", x: 810 },
  { d: "M810 244V235", t: "blue", x: 812 },
  { d: "M850 410V320H1002V410M845 320H1007M845 320L926 290L1007 320", t: "sky", x: 850 },
  ...Array.from({ length: 6 }, (_, i) => ({
    d: `M${866 + i * 24} 386V340a4 4 0 0 1 8 0V386`,
    t: "sky" as const,
    x: 866 + i * 24,
  })),

  // 4. Trees: circles on sticks, and a right-angle triangle with a θ arc.
  { d: `${circle(1032, 358, 17)}M1032 375V410`, t: "sky", x: 1030 },
  { d: `${circle(1066, 374, 12)}M1066 386V410`, t: "sky", x: 1062 },
  { d: "M1088 394H1132L1088 330ZM1110 394V410", t: "sky", x: 1088 },
  { d: "M1118 394a14 14 0 0 1 3-8.6M1101 382a2.6 4 0 1 0 0.01 0M1098.6 382h5", t: "blue", x: 1100 },

  // 5. Chalkboard with a sine wave and ∫ dx.
  { d: "M1150 282h140v68h-140zM1166 350l-10 60M1274 350l10 60", t: "sky", x: 1150 },
  { d: "M1258 300c-5-3-9 0-9 5v22c0 5-4 8-9 5", t: "blue", x: 1240 },
  { d: `${circle(1263, 324, 3.6)}M1266.6 312V328M1272 319l7 9M1279 319l-7 9`, t: "blue", x: 1262 },

  // 6. Compass with a dotted arc.
  { d: `${circle(1336, 290, 4.5)}M1336 285.5V274M1333 294L1318 404`, t: "sky", x: 1300 },

  // 8. Ground + grass ticks.
  { d: `M0 ${GROUND}H1440`, t: "navy", x: 0 },
  {
    d: "M60 410l-3-8M65 410l1-10M70 410l4-7M260 410l-2-8M265 410l2-9M690 410l-3-7M694 410l2-9M1040 410l-3-7M1110 410l3-8M1300 410l-2-8M1305 410l2-9M1420 410l-3-8M1425 410l2-8",
    t: "navy",
    x: 60,
  },
];

// 7. Floating symbols: √ Σ Δ ÷ (bob ±4px).
const symbols: (Stroke & { b: number })[] = [
  { d: "M292 128l5 6 7-18h12", t: "sky", x: 292, b: 0 },
  { d: "M712 118h-13l8 9-8 9h13", t: "sky", x: 700, b: -1.2 },
  { d: "M944 132l8-15 8 15Z", t: "sky", x: 944, b: -2.4 },
  { d: `M1368 158h15${circle(1375.5, 152, 1.3)}${circle(1375.5, 164, 1.3)}`, t: "sky", x: 1368, b: -0.6 },
];

const delay = (x = 0): CSSProperties => ({ "--d": `${((x / 1440) * 1.3).toFixed(2)}s` }) as CSSProperties;
const cls = (t: Tone, extra = "d") => `${extra} t-${t}`;

/** `crop` renders a fixed slice of the composition (used by the promo panels). */
export function HeroLineArt({ crop, className, strokeWidth }: { crop?: string; className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox={crop ?? "0 0 1440 450"}
      preserveAspectRatio={crop ? "xMidYMid meet" : "xMidYMax slice"}
      role="img"
      aria-label={site.hero.illustrationLabel}
      className={`art block ${className ?? "aspect-[1.6/1] w-full md:aspect-[3.2/1]"}`}
      style={strokeWidth ? { strokeWidth } : undefined}
    >
      <defs>
        <linearGradient id="art-grid" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="540" y2="0">
          <stop offset="0" stopColor="var(--sky)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--sky)" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {grid.map((s) => (
        <path key={s.d} d={s.d} pathLength={1} className={cls(s.t)} style={delay(s.x)} />
      ))}
      {strokes.map((s) => (
        <path key={s.d} d={s.d} pathLength={1} className={cls(s.t, s.cls)} style={delay(s.x)} />
      ))}

      {/* Clock minute hand: one turn every 60s around the clock centre. */}
      <g className="spin" style={{ transformOrigin: "810px 244px" }}>
        <path d="M810 244H821" pathLength={1} className={cls("blue")} style={delay(820)} />
      </g>

      {/* Chalkboard sine wave: redraws every 6s. */}
      <path
        d="M1164 316c6-14 14-14 20 0s14 14 20 0 14-14 20 0 14 14 20 0"
        pathLength={1}
        className={cls("blue", "d sine")}
        style={delay(1164)}
      />

      {/* Compass pencil leg: swings ±3° about the hinge. */}
      <g className="swing" style={{ transformOrigin: "1336px 290px" }}>
        <path d="M1339 294L1360 390M1355 388l7 16 3-17" pathLength={1} className={cls("blue")} style={delay(1340)} />
      </g>
      {/* The dotted arc it is drawing, out to the right edge. */}
      <path d="M1366 404Q1404 378 1440 386" className="t-sky fade" strokeDasharray="0.5 7" style={delay(1440)} />

      {symbols.map((s) => (
        <g key={s.d} className="bob" style={{ "--b": `${s.b}s` } as CSSProperties}>
          <path d={s.d} pathLength={1} className={cls(s.t)} style={delay(s.x)} />
        </g>
      ))}
    </svg>
  );
}

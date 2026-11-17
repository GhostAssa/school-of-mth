/**
 * Shared particle logic for the hero portrait (IMAGERY.md §2).
 * Used by both the WebGL renderer and the canvas-2D fallback so they behave the same.
 */

export const GLYPHS = ["π", "∑", "√", "∞", "×", "÷", "∫", "Δ"];
export const GLYPH_RATE = 1 / 20;
/** World units: the figure spans y ∈ [-1, 1]; the camera shows ±HALF_H. */
export const HALF_H = 1.12;

export type PointCloud = {
  count: number;
  aspect: number;
  /** x, y, depth, luminance, edgeDistance — stride 5 */
  data: Float32Array;
};

let cache: Promise<PointCloud> | null = null;

/** Fetch and parse /portrait/points.bin: uint32 header length, JSON header, Float32 data. */
export function loadPoints(): Promise<PointCloud> {
  cache ??= fetch("/portrait/points.bin")
    .then((r) => {
      if (!r.ok) throw new Error(`points.bin ${r.status}`);
      return r.arrayBuffer();
    })
    .then((buf) => {
      const headerLen = new DataView(buf).getUint32(0, true);
      const header = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, headerLen)).trim());
      const data = new Float32Array(buf, 4 + headerLen, header.count * header.stride);
      return { count: header.count, aspect: header.aspect, data };
    });
  cache.catch(() => (cache = null));
  return cache;
}

/** ~18k desktop, ~6k mobile, ~3k when hardwareConcurrency ≤ 4 (CLAUDE.md §5). */
export function particleBudget(kind: "webgl" | "2d" = "webgl") {
  if (kind === "2d") return 4000;
  const cores = navigator.hardwareConcurrency ?? 8;
  if (cores <= 4) return 3000;
  const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  return mobile ? 6000 : 18000;
}

export const hash = (n: number) => {
  const s = Math.sin(n) * 43758.5453123;
  return s - Math.floor(s);
};

export type Particle = {
  x: number;
  y: number;
  z: number;
  ink: number;
  edge: number;
  seed: number;
  glyph: number;
};

/** Evenly thin the cloud down to `budget` points; give each a seed and 1-in-20 a glyph. */
export function selectParticles(cloud: PointCloud, budget: number): Particle[] {
  const keep = Math.min(1, budget / cloud.count);
  const out: Particle[] = [];
  for (let i = 0; i < cloud.count; i++) {
    if (keep < 1 && hash(i * 12.9898 + 78.233) > keep) continue;
    const o = i * 5;
    const seed = hash(i * 3.17 + 0.5);
    out.push({
      x: cloud.data[o],
      y: cloud.data[o + 1],
      z: cloud.data[o + 2] * 0.35,
      // Dark particles on light paper: denser/bigger where the photo is darker.
      ink: 1 - cloud.data[o + 3],
      edge: cloud.data[o + 4],
      seed,
      glyph: hash(seed * 917.3) < GLYPH_RATE ? 1 : 0,
    });
  }
  return out;
}

export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Dissolve threshold. uDissolve idles ~0.35 (right/top edges drifting) and reaches 1.0
 * as the visitor scrolls out of the hero, by which point every particle has blown away.
 */
export const threshold = (uDissolve: number) => 1.0 - (uDissolve - 0.35) * 1.77;

/** How eager a particle is to dissolve: edges first, then the right shoulder and the top. */
export function dissolveKey(p: Pick<Particle, "x" | "y" | "edge" | "seed">) {
  const edgeness = 1 - smoothstep(0, 0.35, p.edge);
  const rightBias = smoothstep(-0.2, 0.9, p.x) * 0.35;
  const topBias = smoothstep(0.1, 1.0, p.y) * 0.3;
  const noise = (hash(p.seed * 91.7) - 0.5) * 0.24;
  return edgeness * 0.6 + rightBias + topBias + noise;
}

/** Sin-based pseudo curl field; mirrored in the vertex shader. */
export function curl(x: number, y: number, z: number, t: number): [number, number, number] {
  return [
    Math.sin(y * 3.1 + t * 0.3) + Math.cos(z * 2.3 + t * 0.2),
    Math.sin(z * 2.7 + t * 0.25) + Math.cos(x * 3.3),
    Math.sin(x * 2.9) + Math.cos(y * 2.1 + t * 0.2),
  ];
}

/** Idle breathing 0.3 ↔ 0.42 over 6s, then pushed to 1.0 by hero scroll progress. */
export function dissolveAt(time: number, scroll: number) {
  const idle = 0.36 + 0.06 * Math.sin((time * Math.PI * 2) / 6);
  return idle + (1.0 - idle) * Math.min(1, Math.max(0, scroll));
}

/** Glyph atlas: one row of 8 cells, white on transparent, in JetBrains Mono. */
export function createGlyphAtlas(cell = 64) {
  const canvas = document.createElement("canvas");
  canvas.width = cell * GLYPHS.length;
  canvas.height = cell;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const family = getComputedStyle(document.body).getPropertyValue("--font-jetbrains").trim() || "monospace";
  ctx.font = `500 ${cell * 0.72}px ${family}, ui-monospace, monospace`;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  GLYPHS.forEach((g, i) => ctx.fillText(g, cell * i + cell / 2, cell / 2 + cell * 0.04));
  return canvas;
}

/** Where the figure sits inside the canvas, and its scale, in world units. */
export function figureOffset(canvasAspect: number, desktop: boolean, figureAspect: number) {
  const halfW = HALF_H * canvasAspect;
  if (!desktop) return { x: 0, y: -0.06, s: 1 };
  // Hug the right side so the head clears the headline; shoulders sit on the canvas bottom
  // (which is 120px into the next section).
  const s = 0.86;
  return { x: Math.max(0, halfW - figureAspect * s - 0.02), y: -HALF_H + s, s };
}

/** Desktop layout = the canvas is the wide right-hand column, not the stacked mobile block. */
export const isDesktopCanvas = () => window.innerWidth >= 1024;

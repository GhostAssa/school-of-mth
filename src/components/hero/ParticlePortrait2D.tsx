"use client";

import { useEffect, useRef } from "react";
import {
  GLYPHS,
  HALF_H,
  curl,
  dissolveAt,
  dissolveKey,
  figureOffset,
  hash,
  isDesktopCanvas,
  smoothstep,
  threshold,
  type Particle,
} from "./particles";

type Props = {
  particles: Particle[];
  figureAspect: number;
  active: boolean;
  getScroll: () => number;
  onFail: () => void;
};

const INK = [5, 7, 13];
const BLUE = [47, 123, 255];

/**
 * Canvas-2D fallback when WebGL is unavailable (CLAUDE.md §6): the same points and
 * dissolve logic as the shader, computed in JS, with ~4k particles.
 */
export default function ParticlePortrait2D({ particles, figureAspect, active, getScroll, onFail }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      onFail();
      return;
    }
    const keys = particles.map((p) => dissolveKey(p));
    const family = getComputedStyle(document.body).getPropertyValue("--font-jetbrains").trim() || "monospace";
    const mouse = { x: 9, y: 9, tx: 9, ty: 9, on: 0, ton: 0 };
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    const start = performance.now();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      const off = figureOffset(w / h, isDesktopCanvas(), figureAspect);
      mouse.tx = (nx * HALF_H * (w / h) - off.x) / off.s;
      mouse.ty = (ny * HALF_H - off.y) / off.s;
      mouse.ton = Math.abs(nx) <= 1.1 && Math.abs(ny) <= 1.1 ? 1 : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!activeRef.current) return;
      const t = (performance.now() - start) / 1000;
      const uD = dissolveAt(t, getScroll());
      const T = threshold(uD);
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.on += (mouse.ton - mouse.on) * 0.08;

      const zoom = h / (HALF_H * 2); // css px per world unit
      const off = figureOffset(w / h, isDesktopCanvas(), figureAspect);
      const scale = Math.max(0.8, Math.min(1.8, h / 560));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let x = p.x + Math.sin(t * 0.6 + p.seed * 6.2831) * 0.004;
        let y = p.y + Math.sin(t * 0.6 + p.seed * 6.2831) * 0.004;
        const amount = smoothstep(T - 0.25, T, keys[i]);
        if (amount > 0.001) {
          const c = curl(p.x * 1.7 + p.seed, p.y * 1.7 + p.seed, p.z * 1.7 + p.seed, t * 0.35);
          let dx = 0.7 + 0.8 * c[0];
          let dy = 0.55 + 0.8 * c[1];
          const len = Math.hypot(dx, dy, 0.8 * c[2]) || 1;
          dx /= len;
          dy /= len;
          const k = amount * 0.6 * (0.4 + 0.6 * hash(p.seed * 13.1));
          x += dx * k;
          y += dy * k;
        }
        const mdx = x - mouse.x;
        const mdy = y - mouse.y;
        const md = Math.hypot(mdx, mdy);
        const f = (1 - smoothstep(0, 0.18, md)) * mouse.on;
        if (f > 0) {
          x += (mdx / Math.max(md, 1e-4)) * f * f * 0.12;
          y += (mdy / Math.max(md, 1e-4)) * f * f * 0.12;
        }
        const alpha = 1 - smoothstep(0.75, 1, amount);
        if (alpha < 0.02) continue;
        const sx = w / 2 + (x * off.s + off.x) * zoom;
        const sy = h / 2 - (y * off.s + off.y) * zoom;
        const mix = smoothstep(0, 0.55, amount);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `rgb(${INK[0] + (BLUE[0] - INK[0]) * mix},${INK[1] + (BLUE[1] - INK[1]) * mix},${INK[2] + (BLUE[2] - INK[2]) * mix})`;
        const size = (1.6 + p.ink) * scale * 1.25 * (1 - 0.45 * amount);
        if (p.glyph) {
          ctx.font = `500 ${size * 3}px ${family}, monospace`;
          ctx.fillText(GLYPHS[Math.floor(((p.seed * 7.31) % 1) * GLYPHS.length)], sx, sy);
        } else {
          ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [particles, figureAspect, getScroll, onFail]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none h-full w-full" />;
}

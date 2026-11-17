/** Characters cycled through while a word is scrambling. */
export const SCRAMBLE_GLYPHS = "π∑√∞×÷∫Δ0123456789";

export type ScrambleOptions = {
  duration?: number;
  glyphs?: string;
  onFrame: (chars: string[], locked: number) => void;
  onDone?: () => void;
};

/**
 * Cycle each character through random maths glyphs and digits, then lock the
 * real characters in from left to right over `duration` ms. Returns a cancel fn.
 */
export function scramble(text: string, { duration = 900, glyphs = SCRAMBLE_GLYPHS, onFrame, onDone }: ScrambleOptions) {
  const chars = [...text];
  const start = performance.now();
  let raf = 0;
  let lastSwap = 0;
  let current = chars.map((c) => (c === " " ? c : randomGlyph(glyphs)));

  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    // Characters lock in left → right; the first one holds for a beat.
    const locked = Math.floor(Math.pow(t, 1.4) * chars.length);
    if (now - lastSwap > 45) {
      current = chars.map((c, i) => (i < locked || c === " " ? c : randomGlyph(glyphs)));
      lastSwap = now;
    } else {
      current = current.map((c, i) => (i < locked ? chars[i] : c));
    }
    if (t >= 1) {
      onFrame(chars, chars.length);
      onDone?.();
      return;
    }
    onFrame(current, locked);
    raf = requestAnimationFrame(tick);
  };

  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

function randomGlyph(glyphs: string) {
  const list = [...glyphs];
  return list[Math.floor(Math.random() * list.length)];
}

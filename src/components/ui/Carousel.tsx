"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useAnimationsPaused } from "@/lib/animationsPaused";

/**
 * Native horizontal scroll with snap, dot pagination and a 6s autoplay (DESIGN.md §3.9).
 * Autoplay pauses on hover, on keyboard focus, off-screen and when animations are paused.
 */
export function Carousel({ children, label, interval = 6000 }: { children: ReactNode; label: string; interval?: number }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [positions, setPositions] = useState<number[]>([0]);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const paused = useAnimationsPaused();
  const items = Children.toArray(children);

  // Snap positions the track can actually reach (the last cards share the end position).
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const cards = Array.from(track.children) as HTMLElement[];
    const first = cards[0]?.offsetLeft ?? 0;
    const unique = Array.from(new Set(cards.map((c) => Math.min(Math.round(c.offsetLeft - first), Math.max(0, Math.round(max))))));
    setPositions(unique.length ? unique : [0]);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    io.observe(track);
    return () => io.disconnect();
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const x = track.scrollLeft;
    let nearest = 0;
    positions.forEach((p, i) => {
      if (Math.abs(p - x) < Math.abs(positions[nearest] - x)) nearest = i;
    });
    setActive(nearest);
  };

  const goTo = useCallback(
    (i: number) => {
      trackRef.current?.scrollTo({ left: positions[i], behavior: paused ? "auto" : "smooth" });
    },
    [positions, paused],
  );

  useEffect(() => {
    if (paused || hovered || focused || !visible || positions.length < 2) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      goTo((active + 1) % positions.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [paused, hovered, focused, visible, positions, active, goTo, interval]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
    >
      <ul
        ref={trackRef}
        onScroll={onScroll}
        tabIndex={0}
        aria-label={`${label}, scroll sideways for more`}
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 outline-offset-4 md:gap-5"
      >
        {items.map((child, i) => (
          <li
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
            className="relative w-[85vw] max-w-[340px] shrink-0 snap-start md:w-[340px]"
          >
            {child}
          </li>
        ))}
      </ul>

      {positions.length > 1 && (
        <div className="mt-8 flex items-center gap-1">
          {positions.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show review ${i + 1}`}
              aria-current={i === active ? "true" : undefined}
              className="flex h-11 min-w-7 items-center justify-center px-1"
            >
              <span
                className={`block h-2 rounded-full transition-[width,background-color] duration-300 ${i === active ? "w-6 bg-ink" : "w-2 bg-line"}`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

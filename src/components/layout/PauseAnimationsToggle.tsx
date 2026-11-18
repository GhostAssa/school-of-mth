"use client";

import { site } from "@/content/site";
import { setAnimationsPaused, useAnimationsPaused } from "@/lib/animationsPaused";
import { PauseIcon, PlayIcon } from "../ui/Icons";

/** "Pause animations" / "Play animations" (DESIGN.md §3.2, §3.16). Stops every loop site-wide. */
export function PauseAnimationsToggle({ className = "" }: { className?: string }) {
  const paused = useAnimationsPaused();
  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={() => setAnimationsPaused(!paused)}
      className={`inline-flex min-h-11 items-center gap-2 text-[12px] font-medium tracking-[0.1em] text-grey uppercase transition-colors hover:text-ink ${className}`}
    >
      {paused ? <PlayIcon size={14} /> : <PauseIcon size={14} />}
      <span>{paused ? site.hero.play : site.hero.pause}</span>
    </button>
  );
}

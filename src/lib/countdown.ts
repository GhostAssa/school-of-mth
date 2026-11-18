"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

export const EARLY_BIRD_ENDS = Date.parse(site.dates.earlyBirdEnds);
export const CLASSES_START = Date.parse(site.dates.classesStart);

/**
 * The time the page was built (next.config.ts). Server and client both render with it
 * first, so hydration always matches; the real clock takes over after mount.
 */
export const BUILD_TIME = Number(process.env.NEXT_PUBLIC_BUILD_TIME) || Date.parse("2026-11-18T12:00:00+01:00");

export const isEarlyBird = (now: number) => now < EARLY_BIRD_ENDS;

export type Countdown = {
  /** "Early Bird" before the deadline, "Classes start" after it. */
  label: string;
  earlyBird: boolean;
  /** `DDd HHh MMm` */
  text: string;
  /** Screen-reader friendly version. */
  spoken: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

export function getCountdown(now: number): Countdown {
  const earlyBird = isEarlyBird(now);
  const target = earlyBird ? EARLY_BIRD_ENDS : CLASSES_START;
  const totalMinutes = Math.floor(Math.max(0, target - now) / 60_000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  const label = earlyBird ? "Early Bird" : "Classes start";
  return {
    label,
    earlyBird,
    text: `${pad(days)}d ${pad(hours)}h ${pad(minutes)}m`,
    spoken: `${label} in ${days} days, ${hours} hours and ${minutes} minutes`,
  };
}

/** Offset from `?now=<ISO date>`, for checking the post-deadline state (DEPLOY.md §1). */
function readNowOverride(): number {
  try {
    const raw = new URLSearchParams(window.location.search).get("now");
    if (!raw) return 0;
    const t = Date.parse(raw);
    return Number.isNaN(t) ? 0 : t - Date.now();
  } catch {
    return 0;
  }
}

/** Current time, ticking every `intervalMs` (default 60s). Starts at BUILD_TIME for SSR. */
export function useNow(intervalMs = 60_000) {
  const [now, setNow] = useState(BUILD_TIME);
  useEffect(() => {
    const offset = readNowOverride();
    const tick = () => setNow(Date.now() + offset);
    tick();
    const id = window.setInterval(tick, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

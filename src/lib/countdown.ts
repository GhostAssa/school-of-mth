"use client";

import { useEffect, useState } from "react";
import { BUILD_TIME } from "./dates";

export { getCountdown, isEarlyBird } from "./dates";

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

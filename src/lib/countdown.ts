"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const EARLY_BIRD = Date.parse(site.dates.earlyBirdEnds);
const SESSION = Date.parse(site.dates.classesStart);

export type Countdown = {
  /** "Early Bird" until 25 Dec 2026, then "Session starts". */
  label: string;
  earlyBirdOpen: boolean;
  days: number;
  hours: number;
  minutes: number;
  /** `DDd HHh MMm` */
  text: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

export function getCountdown(now: number): Countdown {
  const earlyBirdOpen = now < EARLY_BIRD;
  const target = earlyBirdOpen ? EARLY_BIRD : SESSION;
  const ms = Math.max(0, target - now);
  const totalMinutes = Math.floor(ms / 60_000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  return {
    label: earlyBirdOpen ? site.nav.strip.right : site.nav.strip.rightAfter,
    earlyBirdOpen,
    days,
    hours,
    minutes,
    text: `${pad(days)}d ${pad(hours)}h ${pad(minutes)}m`,
  };
}

const clockFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.contact.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/** Live local time in Ibadan (WAT, UTC+1). */
export function formatClock(now: number) {
  return clockFormat.format(now);
}

/**
 * Current time, ticking every `intervalMs`. Returns null during SSR and the first
 * client render so server and client markup match.
 */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

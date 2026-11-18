"use client";

import { useSyncExternalStore } from "react";

/**
 * Global "Pause animations" state (CLAUDE.md §4 step 2, §5).
 *
 * - Persisted in localStorage; if storage throws (private mode) it lives in memory only.
 * - With no stored choice it follows `prefers-reduced-motion`.
 * - Mirrored to `<html data-paused>` so CSS can stop every loop before React hydrates
 *   (the inline script in layout.tsx sets it before first paint).
 */

export const PAUSED_KEY = "som-animations-paused";
const QUERY = "(prefers-reduced-motion: reduce)";

let memory: boolean | null = null;
const listeners = new Set<() => void>();

function readStored(): boolean | null {
  try {
    const v = window.localStorage.getItem(PAUSED_KEY);
    return v === null ? null : v === "1";
  } catch {
    return memory;
  }
}

function read(): boolean {
  const stored = readStored();
  if (stored !== null) return stored;
  return window.matchMedia(QUERY).matches;
}

function apply(paused: boolean) {
  if (paused) document.documentElement.setAttribute("data-paused", "");
  else document.documentElement.removeAttribute("data-paused");
}

export function setAnimationsPaused(paused: boolean) {
  memory = paused;
  try {
    window.localStorage.setItem(PAUSED_KEY, paused ? "1" : "0");
  } catch {
    // private mode: in-memory only
  }
  apply(paused);
  listeners.forEach((l) => l());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const mql = window.matchMedia(QUERY);
  const onMql = () => {
    if (readStored() === null) apply(read());
    onChange();
  };
  mql.addEventListener("change", onMql);
  return () => {
    listeners.delete(onChange);
    mql.removeEventListener("change", onMql);
  };
}

/** True when animations are paused. During SSR and hydration it reports `false`. */
export function useAnimationsPaused() {
  return useSyncExternalStore(subscribe, read, () => false);
}

/** Same, but `null` until the client has checked, so effects can wait for the real value. */
export function useAnimationsPausedResolved(): boolean | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

/** Inline, render-blocking script for <head>: sets `data-paused` before first paint. */
export const pausedBootScript = `(function(){try{var v=null;try{v=localStorage.getItem(${JSON.stringify(
  PAUSED_KEY,
)})}catch(e){}var p=v===null?matchMedia(${JSON.stringify(QUERY)}).matches:v==="1";if(p)document.documentElement.setAttribute("data-paused","")}catch(e){}})()`;

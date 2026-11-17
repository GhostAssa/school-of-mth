"use client";

import { useScroll } from "framer-motion";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { site } from "@/content/site";
import { useReducedMotionResolved } from "@/lib/useReducedMotion";
import { loadPoints, particleBudget, selectParticles, type Particle } from "./particles";

// three / r3f stay out of the main bundle and never run on the server.
const ParticlePortrait = dynamic(() => import("./ParticlePortrait"), { ssr: false });
const ParticlePortrait2D = dynamic(() => import("./ParticlePortrait2D"), { ssr: false });

type Mode = "pending" | "webgl" | "2d" | "static";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Picks the renderer: WebGL particles → canvas-2D particles → static dot portrait.
 * Reduced motion always gets the static portrait. Rendering pauses off-screen and
 * when the tab is hidden.
 */
export function PortraitStage({ heroRef }: { heroRef: RefObject<HTMLElement | null> }) {
  const reduced = useReducedMotionResolved();
  const [mode, setMode] = useState<Mode>("pending");
  const [cloud, setCloud] = useState<{ particles: Particle[]; aspect: number } | null>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [shown, setShown] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const getScroll = useCallback(() => scrollYProgress.get(), [scrollYProgress]);

  // Decide the renderer once we know the motion preference; load points when idle.
  useEffect(() => {
    if (reduced === null) return;
    if (reduced) {
      setMode("static");
      return;
    }
    const kind = hasWebGL() ? "webgl" : "2d";
    let cancelled = false;
    const start = () =>
      loadPoints()
        .then((c) => {
          if (cancelled) return;
          setCloud({ particles: selectParticles(c, particleBudget(kind)), aspect: c.aspect });
          setMode(kind);
        })
        .catch(() => !cancelled && setMode("static"));
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1200 })
      : window.setTimeout(start, 300);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [reduced]);

  // Swap renderers on failure, keeping the same point budget logic.
  const onContextLost = useCallback(() => {
    loadPoints()
      .then((c) => {
        setCloud({ particles: selectParticles(c, particleBudget("2d")), aspect: c.aspect });
        setMode("2d");
      })
      .catch(() => setMode("static"));
  }, []);
  const onFail = useCallback(() => setMode("static"), []);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    if (mode === "pending") return;
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, [mode]);

  const active = onScreen && tabVisible;

  return (
    <div ref={boxRef} className="absolute inset-0">
      <p className="sr-only-text">{site.hero.portraitAlt}</p>
      <div
        aria-hidden
        className={`absolute inset-0 transition-opacity duration-[1200ms] ease-[var(--ease)] ${shown ? "opacity-100" : "opacity-0"}`}
      >
        {mode === "webgl" && cloud && (
          <ParticlePortrait
            particles={cloud.particles}
            figureAspect={cloud.aspect}
            active={active}
            getScroll={getScroll}
            onContextLost={onContextLost}
          />
        )}
        {mode === "2d" && cloud && (
          <ParticlePortrait2D
            particles={cloud.particles}
            figureAspect={cloud.aspect}
            active={active}
            getScroll={getScroll}
            onFail={onFail}
          />
        )}
        {mode === "static" && (
          <img
            src="/portrait/static.png"
            alt=""
            className="absolute right-0 bottom-0 h-full w-auto max-w-none object-contain object-bottom max-md:left-1/2 max-md:-translate-x-1/2"
          />
        )}
      </div>
    </div>
  );
}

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
    let cancelled = false;
    let started = false;
    // The static dot portrait shows straight away. Particles (and the three.js bundle)
    // boot on the first interaction, or a few seconds after load, so they never
    // compete with first paint and hydration.
    const start = () => {
      if (started || cancelled) return;
      started = true;
      cleanup();
      const kind = hasWebGL() ? "webgl" : "2d";
      loadPoints()
        .then((c) => {
          if (cancelled) return;
          setCloud({ particles: selectParticles(c, particleBudget(kind)), aspect: c.aspect });
          setMode(kind);
        })
        .catch(() => !cancelled && setMode("static"));
    };
    const events = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    let timer = 0;
    const arm = () => (timer = window.setTimeout(start, 6000));
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    function cleanup() {
      events.forEach((e) => window.removeEventListener(e, start));
      window.removeEventListener("load", arm);
      window.clearTimeout(timer);
    }
    return () => {
      cancelled = true;
      cleanup();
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
  const live = mode === "webgl" || mode === "2d";

  return (
    <div ref={boxRef} className="absolute inset-0">
      <p className="sr-only-text">{site.hero.portraitAlt}</p>
      {/* Poster: the ink dot portrait, sized like the live figure, until particles take over. */}
      {reduced === false && (
        <img
          src="/portrait/static-ink.png"
          alt=""
          aria-hidden
          decoding="async"
          className={`absolute inset-x-0 bottom-[2%] h-[89%] w-full object-contain object-bottom transition-opacity duration-[1200ms] ease-[var(--ease)] lg:bottom-0 lg:h-[86%] lg:object-[right_bottom] ${live && shown ? "opacity-0" : "opacity-90"}`}
        />
      )}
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
            className="absolute inset-0 h-full w-full object-contain object-bottom lg:object-[right_bottom]"
          />
        )}
      </div>
    </div>
  );
}

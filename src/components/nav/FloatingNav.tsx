"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { EASE, useReducedMotion } from "@/lib/useReducedMotion";
import { Logo } from "../brand/Logo";
import { ChevronsIcon, MenuIcon } from "../ui/Icons";
import { MobileMenu } from "./MobileMenu";
import { StatusStrip } from "./StatusStrip";

/**
 * Floating pill nav with an attached status strip (DESIGN.md §3.1).
 * The strip tucks up into the pill when scrolling down past 120px and returns on scroll up.
 */
export function FloatingNav() {
  const [stripVisible, setStripVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const reduced = useReducedMotion();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y < 120) setStripVisible(true);
      else if (delta > 4) setStripVisible(false);
      else if (delta < -4) setStripVisible(true);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-3 md:px-4">
        <motion.div
          layout={!reduced}
          transition={{ duration: 0.5, ease: EASE }}
          className="pointer-events-auto mx-auto max-w-[1100px] overflow-hidden rounded-[28px] bg-paper md:rounded-[32px] shadow-[0_12px_40px_rgba(5,7,13,0.18)]"
        >
          <motion.div
            layout="position"
            className="relative z-10 flex h-14 items-center justify-between rounded-full bg-ink pr-2 pl-4 md:h-16 md:pl-6"
          >
            <a href="#top" aria-label="School of MTH — back to top" className="rounded-full">
              <Logo tone="dark" size="sm" />
            </a>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                aria-label="Open menu"
                className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-ink-3 md:h-12 md:w-12"
              >
                <MenuIcon />
              </button>
              <a
                href="#pricing"
                className="sheen group/cta inline-flex h-10 items-center gap-2 rounded-full bg-blue px-4 text-sm font-semibold text-ink transition-colors hover:bg-blue-bright md:h-12 md:px-6"
              >
                {site.nav.cta}
                <ChevronsIcon size={14} className="transition-transform duration-300 group-hover/cta:translate-x-1" />
              </a>
            </div>
          </motion.div>
          <AnimatePresence initial={false}>
            {stripVisible && (
              <motion.div
                key="strip"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
              >
                <StatusStrip />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

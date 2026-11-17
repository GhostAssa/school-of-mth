"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { EASE, useReducedMotion } from "@/lib/useReducedMotion";
import { Logo } from "../brand/Logo";
import { Button } from "../ui/Button";
import { CloseIcon } from "../ui/Icons";

/** Full-screen --ink menu with large Space Grotesk links that stagger in. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col bg-ink text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
        >
          <div className="container-x flex items-center justify-between pt-6">
            <Logo tone="dark" size="sm" />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-3 text-white"
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Primary" className="container-x flex flex-1 flex-col justify-center">
            <ul className="flex flex-col gap-2">
              {site.nav.links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: reduced ? 0 : 0.08 + i * 0.07 }}
                >
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-baseline gap-4 font-display text-[44px] leading-[1.05] font-bold tracking-[-0.03em] transition-colors hover:text-blue md:text-[72px]"
                  >
                    <span className="step-num text-blue">0{i + 1}.</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>
          <div className="container-x flex flex-wrap items-center justify-between gap-4 pb-8">
            <a href={site.contact.tel} className="font-mono text-sm text-grey hover:text-white">
              {site.contact.phone}
            </a>
            <Button href={site.contact.whatsapp} surface="dark">
              {site.nav.cta}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

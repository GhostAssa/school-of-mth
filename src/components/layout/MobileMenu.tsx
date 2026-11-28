"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { EASE } from "@/lib/useReducedMotion";
import { Logo } from "../brand/Logo";
import { CloseIcon } from "../ui/Icons";
import { PillButton } from "../ui/PillButton";

const OFFSETS = [0, 0.35, 0.08, 0.25];

/**
 * Full-screen white menu (DESIGN.md §3.1): H2-size staggered links that fade up 60ms apart,
 * then the primary CTA and the phone number. Escape closes; Tab stays inside.
 */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = ref.current;
    root?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !root) return;
      const focusables = root.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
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
        <m.div
          ref={ref}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <div className="container-x flex h-[72px] shrink-0 items-center justify-between lg:h-20">
            <Logo />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="-mr-2 flex h-11 w-11 items-center justify-center text-ink"
            >
              <CloseIcon size={26} />
            </button>
          </div>
          <nav aria-label="Primary" className="container-x flex flex-1 flex-col justify-center py-10">
            <ul className="flex flex-col gap-1 md:gap-2">
              {site.header.links.map((link, i) => (
                <m.li
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.1 + i * 0.06 }}
                  className="stagger-line"
                  style={{ "--o": OFFSETS[i % OFFSETS.length] } as React.CSSProperties}
                >
                  <a href={link.href} onClick={onClose} className="h2 inline-block py-1 text-ink transition-colors hover:text-blue">
                    {link.label}
                  </a>
                </m.li>
              ))}
            </ul>
          </nav>
          <div className="container-x flex flex-wrap items-center justify-between gap-6 border-t border-line py-8">
            <PillButton href={site.contact.whatsapp}>{site.header.pill}</PillButton>
            <a href={site.contact.tel} className="font-mono text-[15px] text-grey hover:text-ink">
              {site.header.menuFooter}
            </a>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

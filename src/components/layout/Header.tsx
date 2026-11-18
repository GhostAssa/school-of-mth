"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Logo } from "../brand/Logo";
import { PillButton } from "../ui/PillButton";
import { MobileMenu } from "./MobileMenu";

/**
 * Sticky white header (DESIGN.md §3.1). Hides on scroll down and slides back on scroll up
 * once the page is past 200px. The hamburger opens the full-screen menu.
 */
export function Header() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y < 200) setHidden(false);
      else if (delta > 4) setHidden(true);
      else if (delta < -4) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    burgerRef.current?.focus();
  }, []);

  return (
    <>
      <header
        // Keyboard users always get the header back.
        onFocusCapture={() => setHidden(false)}
        className={`sticky top-0 z-40 border-b border-line bg-white transition-transform duration-500 ease-[var(--ease)] ${hidden && !open ? "-translate-y-full" : ""}`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4 lg:h-20">
          <a href="#top" aria-label={`${site.brand.name}, back to top`} className="rounded-md">
            <Logo />
          </a>
          <div className="flex items-center gap-5 sm:gap-7">
            <PillButton href={site.contact.whatsapp} variant="outline" className="hidden sm:inline-flex">
              {site.header.pill}
            </PillButton>
            <button
              ref={burgerRef}
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
              className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[6px]"
            >
              <span className="block h-[2px] w-[22px] rounded-full bg-ink" />
              <span className="block h-[2px] w-[22px] rounded-full bg-ink" />
              <span className="block h-[2px] w-[22px] rounded-full bg-ink" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} />
    </>
  );
}

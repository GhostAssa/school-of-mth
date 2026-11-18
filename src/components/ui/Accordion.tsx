"use client";

import { AnimatePresence, m } from "framer-motion";
import { useId, useState } from "react";
import type { FaqItem } from "@/content/site";
import { useAnimationsPaused } from "@/lib/animationsPaused";
import { EASE } from "@/lib/useReducedMotion";
import { PlusIcon } from "./Icons";
import { PlaceholderBadge } from "./Text";

/** Hairline rows; `+` rotates 45° to `×`; the panel height animates over 300ms. First item open. */
export function Accordion({ items }: { items: readonly FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const paused = useAnimationsPaused();

  return (
    <ul className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <li key={item.question} className="border-b border-line">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-[18px] leading-snug font-semibold text-ink"
              >
                <span>
                  {item.question}
                  <PlaceholderBadge show={!!item.placeholder} />
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center text-blue transition-transform duration-300 ease-[var(--ease)] ${isOpen ? "rotate-45" : ""}`}
                >
                  <PlusIcon size={22} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: paused ? 0 : 0.3, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[560px] pb-6 text-grey">{item.answer}</p>
                </m.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

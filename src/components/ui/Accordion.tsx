"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import type { FaqItem } from "@/content/site";
import { EASE, useReducedMotion } from "@/lib/useReducedMotion";
import { PlusIcon } from "./Icons";
import { PlaceholderBadge } from "./PlaceholderBadge";

/** Full-width rows; `+` rotates to `×`; the panel opens with a height animation. */
export function Accordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const reduced = useReducedMotion();

  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <li key={item.question} className="rounded-[16px] border border-black/[0.08] bg-paper-2">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 rounded-[16px] px-5 py-5 text-left text-[17px] font-medium text-black md:px-6 md:text-[18px]"
              >
                <span>
                  {item.question} <PlaceholderBadge show={!!item.placeholder} />
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-500 ease-[var(--ease)] ${isOpen ? "rotate-45 bg-ink text-white" : "bg-paper text-black"}`}
                >
                  <PlusIcon size={18} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[560px] px-5 pb-6 text-grey-dark md:px-6">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

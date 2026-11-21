"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { site, type Tile, type TileId } from "@/content/site";
import { getCountdown, useNow } from "@/lib/countdown";
import { buildEnquiry, naira } from "@/lib/enquiry";
import { EASE } from "@/lib/useReducedMotion";
import { Countdown } from "../ui/Countdown";
import { CheckIcon, CloseIcon, CopyIcon, LongArrow } from "../ui/Icons";
import { PillButton } from "../ui/PillButton";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Eyebrow, PlaceholderBadge, TwoToneText } from "../ui/Text";

const b = site.builder;
const ORDER = b.tiles.map((t) => t.id);
// The priced courses (MTH101 + MTH102) move together if single-course registration is off.
const COURSES = b.tiles.filter((t) => t.kind === "course" && t.priced !== false).map((t) => t.id);
const tileTransition = { layout: { duration: 0.35, ease: EASE } };

/**
 * Package builder (DESIGN.md §3.6, CONTENT.md §3.6). Tiles are buttons that move between
 * "Available" and "Sign me up for" with a shared-layout animation. The enquiry message,
 * price and WhatsApp link are rebuilt from site.ts on every change (lib/enquiry.ts).
 */
export function PackageBuilder() {
  const [selected, setSelected] = useState<TileId[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const lastMoved = useRef<TileId | null>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const now = useNow();

  const enquiry = useMemo(() => buildEnquiry(selected, now), [selected, now]);
  const countdown = getCountdown(now);

  // Keep keyboard focus on the tile after it moves to the other box.
  useEffect(() => {
    if (!lastMoved.current) return;
    document.querySelector<HTMLButtonElement>(`[data-tile="${lastMoved.current}"]`)?.focus();
    lastMoved.current = null;
  }, [selected]);

  function toggle(tile: Tile) {
    const adding = !selected.includes(tile.id);
    // If single-course registration isn't allowed, the two courses move together.
    const ids = COURSES.includes(tile.id) && !b.singleCourse.allowed ? COURSES : [tile.id];
    const next = adding
      ? ORDER.filter((id) => selected.includes(id) || ids.includes(id))
      : selected.filter((id) => !ids.includes(id));
    lastMoved.current = tile.id;
    setSelected(next);
    setCopyState("idle");
    const result = buildEnquiry(next, now);
    const names = b.tiles.filter((t) => ids.includes(t.id)).map((t) => t.label);
    setAnnouncement(
      `${adding ? "Added" : "Removed"} ${names.join(" and ")}. ` +
        (result.price !== null
          ? `Your price: ${naira(result.price)}.`
          : result.onRequest
            ? `${result.onRequest} price on request.`
            : "No course selected."),
    );
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(enquiry.message);
      setCopyState("copied");
      setAnnouncement("Message copied.");
    } catch {
      // No clipboard API: select the text so the visitor can copy it themselves.
      const el = messageRef.current;
      const selection = window.getSelection();
      if (el && selection) {
        const range = document.createRange();
        range.selectNodeContents(el);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setCopyState("manual");
      setAnnouncement(`Message selected. ${b.copyFallback}.`);
    }
  }

  const available = b.tiles.filter((t) => !selected.includes(t.id));
  const chosen = b.tiles.filter((t) => selected.includes(t.id));

  return (
    <section id="build" className="section-y bg-panel">
      <div className="container-x">
        <Eyebrow>{b.eyebrow}</Eyebrow>
        <StaggerHeading lines={b.h2} className="h2 text-ink" />
        <TwoToneText text={b.text} className="measure mt-8" />
        <p className="meta mt-6 text-grey">{b.hint}</p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {/* Box A */}
          <div className="rounded-[24px] bg-panel-2 p-5">
            <h3 id="box-available" className="eyebrow mb-4 text-grey">
              {b.available}
            </h3>
            <ul aria-labelledby="box-available" className="flex min-h-[60px] flex-col gap-3">
              {available.map((tile) => (
                <TileButton key={tile.id} tile={tile} added={false} onToggle={toggle} />
              ))}
            </ul>
          </div>

          {/* Box B */}
          <div className="rounded-[24px] border-[1.5px] border-ink bg-white p-5">
            <h3 id="box-selected" className="eyebrow mb-4 text-ink">
              {b.selected}
            </h3>
            <ul aria-labelledby="box-selected" className="flex flex-col gap-3">
              {chosen.map((tile) => (
                <TileButton key={tile.id} tile={tile} added onToggle={toggle} />
              ))}
              <AnimatePresence initial={false}>
                {chosen.length === 0 && (
                  <m.li
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    className="flex h-[60px] items-center rounded-[18px] border border-dashed border-grey-light px-5 text-grey"
                  >
                    {b.empty}
                  </m.li>
                )}
              </AnimatePresence>
            </ul>
            {!b.singleCourse.allowed && <p className="meta mt-4 text-grey">{b.singleCourse.note}</p>}
          </div>
        </div>

        {/* Message */}
        <div className="mt-12">
          <div className="flex items-center justify-between gap-4">
            <h3 className="eyebrow text-blue">{b.messageLabel}</h3>
            <button
              type="button"
              onClick={copy}
              className="arrow-link btn-label inline-flex min-h-11 items-center gap-2 text-ink"
            >
              {copyState === "copied" ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
              <span>{copyState === "copied" ? b.copied : copyState === "manual" ? b.copyFallback : b.copy}</span>
            </button>
          </div>
          <div className="mt-4 rounded-[20px] border border-line bg-white p-6 md:p-8">
            <p ref={messageRef} className="text-[17px] leading-relaxed text-ink md:text-[18px]">
              “{enquiry.message}”
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-[17px] text-grey">
              {b.priceLabel}{" "}
              <strong className="text-[22px] font-semibold text-ink">
                {enquiry.price !== null ? naira(enquiry.price) : enquiry.onRequest ? "" : "—"}
              </strong>
              {enquiry.onRequest && (
                <span className="ml-2 text-[15px]">
                  {enquiry.price !== null && "+ "}
                  {b.priceOnRequest.replace("{list}", enquiry.onRequest)}
                </span>
              )}
            </p>
            {countdown.earlyBird && <Countdown now={now} />}
          </div>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
            <PillButton href={enquiry.whatsappUrl}>{b.cta}</PillButton>
            <p className="meta max-w-[460px] text-grey">{b.helper}</p>
          </div>
        </div>

        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </div>
    </section>
  );
}

function TileButton({ tile, added, onToggle }: { tile: Tile; added: boolean; onToggle: (tile: Tile) => void }) {
  return (
    <m.li layoutId={`tile-${tile.id}`} transition={tileTransition}>
      <button
        type="button"
        data-tile={tile.id}
        onClick={() => onToggle(tile)}
        aria-label={`${added ? "Remove" : "Add"} ${tile.label}`}
        className="group flex min-h-[60px] w-full items-center justify-between gap-4 rounded-[18px] border border-line bg-white px-5 py-3 text-left text-[15px] font-medium text-ink transition-colors hover:border-sky md:text-[16px]"
      >
        <span>
          {tile.label}
          <PlaceholderBadge show={!!tile.placeholder} />
        </span>
        {added ? (
          <CloseIcon size={20} className="shrink-0 text-grey group-hover:text-ink" />
        ) : (
          <LongArrow className="shrink-0 text-blue transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </button>
    </m.li>
  );
}

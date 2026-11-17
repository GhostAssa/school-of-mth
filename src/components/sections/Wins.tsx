"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site, type Win } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Chip } from "../ui/Chip";
import { PlaceholderBadge } from "../ui/PlaceholderBadge";
import { SectionHeading } from "../ui/SectionHeading";

/**
 * "Selected work", adapted. Desktop: a sticky horizontal scroll-jack driven by vertical
 * scroll. Mobile (and reduced motion): a native swipe carousel with snap.
 */
export function Wins() {
  const { wins } = site;
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [jack, setJack] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      const enabled = mq.matches && !reduced;
      setJack(enabled);
      const track = trackRef.current;
      if (!track) return;
      setDistance(enabled ? Math.max(0, track.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [reduced]);

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section aria-labelledby="wins-title" className="relative bg-ink pb-24 text-white lg:pb-40">
      <div className="container-x pt-8 lg:pt-0">
        <SectionHeading id="wins-title" surface="dark" eyebrow={wins.eyebrow} title={wins.h2} />
      </div>

      <div ref={outerRef} style={jack ? { height: `calc(100vh + ${distance}px)` } : undefined} className="relative mt-14 md:mt-20 lg:mt-0">
        <div className={jack ? "sticky top-0 flex h-screen items-center overflow-hidden pt-16" : ""}>
          <m.ul
            ref={trackRef}
            style={jack ? { x } : undefined}
            className={`flex gap-4 md:gap-6 ${jack ? "w-max pr-[max(32px,calc((100vw-1280px)/2+32px))] pl-[max(32px,calc((100vw-1280px)/2+32px))]" : "no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-px-4 px-4 pb-2 md:scroll-px-8 md:px-8"}`}
            aria-label="Selected wins"
          >
            {wins.cards.map((card, i) => (
              <li key={card.headline} className="w-[86vw] max-w-[860px] shrink-0 snap-start sm:w-[70vw] lg:w-[min(56vw,760px,calc((100vh-480px)*1.6))]">
                <WinCard card={card} index={i} />
              </li>
            ))}
          </m.ul>
        </div>
      </div>

      <Accolades />
    </section>
  );
}

function WinCard({ card, index }: { card: Win; index: number }) {
  return (
    <article className="group flex h-full flex-col rounded-[24px] border border-line bg-ink-2 p-3 transition-[border-color] duration-500 hover:border-blue/40 md:p-4">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-ink-3">
        <img
          src={`${card.image}-raw.webp`}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          width={1600}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <picture>
          <source srcSet={`${card.image}.avif`} type="image/avif" />
          <source srcSet={`${card.image}.webp`} type="image/webp" />
          <img
            src={`${card.image}.jpg`}
            alt={card.imageAlt}
            loading="lazy"
            decoding="async"
            width={1600}
            height={1000}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-[var(--ease)] group-hover:opacity-0"
          />
        </picture>
        <span className="absolute top-4 left-4 font-mono text-[11px] tracking-[0.08em] text-white/80">
          {String(index + 1).padStart(2, "0")}.
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-6 p-3 pt-6 md:p-5 md:pt-8">
        <div className="flex flex-wrap gap-2">
          {card.chips.map((chip) => (
            <Chip key={chip} surface="dark">
              {chip}
            </Chip>
          ))}
          <PlaceholderBadge show={!!card.placeholder} className="text-grey" />
        </div>
        <h3 className="font-display text-[26px] leading-[1.05] font-bold tracking-[-0.03em] md:text-[32px]">{card.headline}</h3>
        <figure className="mt-auto border-t border-line pt-6">
          <blockquote className="text-[16px] leading-[1.55] text-blue-soft md:text-[17px]">“{card.quote}”</blockquote>
          <figcaption className="mt-4 flex items-center gap-3">
            <span aria-hidden className="h-8 w-8 rounded-full bg-ink-3 ring-1 ring-line" />
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-medium text-white">{card.name}</span>
              <span className="label text-grey">{card.role}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </article>
  );
}

function Accolades() {
  const { items, placeholder } = site.wins.accolades;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="label px-6 text-white md:px-10">{item}</span>
          <span aria-hidden className="text-blue">
            ◆
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="mt-20 border-y border-line py-6 md:mt-28">
      <p className="sr-only-text">Accolades</p>
      <div className="overflow-hidden">
        <div className="marquee-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
      {placeholder && (
        <div className="container-x mt-3">
          <PlaceholderBadge className="text-grey" />
        </div>
      )}
    </div>
  );
}

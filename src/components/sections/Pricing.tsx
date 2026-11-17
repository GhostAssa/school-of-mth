"use client";

import { site } from "@/content/site";
import { getCountdown, useNow } from "@/lib/countdown";
import { Button } from "../ui/Button";
import { Chip } from "../ui/Chip";
import { Reveal, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Pricing() {
  const { pricing } = site;
  const now = useNow(30_000);
  const countdown = now === null ? null : getCountdown(now);
  const eb = pricing.earlyBird;

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section-y cv-auto overflow-x-clip bg-paper">
      <div className="container-x">
        <SectionHeading id="pricing-title" eyebrow={pricing.eyebrow} title={pricing.h2} />

        <Reveal className="mx-auto mt-14 grid max-w-[1040px] gap-5 md:mt-20 md:grid-cols-2">
          {/* Early Bird — featured */}
          <RevealItem className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-16 -z-0 rounded-full bg-[radial-gradient(closest-side,rgba(47,123,255,0.15),transparent)]"
            />
            <article className="relative flex h-full flex-col rounded-[24px] border border-line bg-ink p-6 text-white md:p-10">
              <div className="flex items-center justify-between">
                <h3 className="h3">{eb.name}</h3>
                <Chip accent>{eb.chip}</Chip>
              </div>
              <p className="mt-10 font-mono text-[15px] text-grey">
                <span className="sr-only-text">Was </span>
                <s>{eb.was}</s>
              </p>
              <p className="mt-1 font-display text-[64px] leading-none font-bold tracking-[-0.04em] md:text-[80px]">
                {eb.price}
              </p>
              <p className="mt-3 font-mono text-[13px] text-blue-soft">{eb.perCourse}</p>
              <div className="mt-10 border-t border-line pt-8 md:mt-auto">
                <Button href={site.contact.whatsapp} surface="dark" className="w-full justify-between">
                  {eb.cta}
                </Button>
                <p className="mt-4 flex items-center justify-center gap-2 font-mono text-[12px] tracking-[0.04em] text-grey uppercase">
                  <span className="pulse-dot" aria-hidden />
                  {countdown && !countdown.earlyBirdOpen ? (
                    "Early Bird has ended"
                  ) : (
                    <>
                      {eb.countdownPrefix}{" "}
                      <span className="text-white tabular-nums">{countdown?.text ?? "--d --h --m"}</span>
                    </>
                  )}
                </p>
              </div>
            </article>
          </RevealItem>

          {/* Normal */}
          <RevealItem>
            <article className="flex h-full flex-col rounded-[24px] border border-black/[0.08] bg-paper-2 p-6 text-black md:p-10">
              <h3 className="h3">{pricing.normal.name}</h3>
              <p aria-hidden className="mt-10 font-mono text-[15px] text-transparent select-none">
                &nbsp;
              </p>
              <p className="mt-1 font-display text-[64px] leading-none font-bold tracking-[-0.04em] md:text-[80px]">
                {pricing.normal.price}
              </p>
              <p className="mt-3 font-mono text-[13px] text-grey-dark">{pricing.normal.perCourse}</p>
              <div className="mt-10 border-t border-black/[0.08] pt-8 md:mt-auto">
                <Button href={site.contact.whatsapp} className="w-full justify-between">
                  {pricing.normal.cta}
                </Button>
                {/* keeps the CTA row level with the Early Bird card's countdown line */}
                <p aria-hidden className="mt-4 hidden h-[18px] md:block" />
              </div>
            </article>
          </RevealItem>
        </Reveal>

        <p className="label mt-12 text-center text-grey-dark">{pricing.footnote}</p>
      </div>
    </section>
  );
}

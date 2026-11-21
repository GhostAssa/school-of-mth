"use client";

import type { ReactNode } from "react";
import { site } from "@/content/site";
import { getCountdown, useNow } from "@/lib/countdown";
import { buildEnquiry, naira, whatsappLink } from "@/lib/enquiry";
import { ArrowLink } from "../ui/ArrowLink";
import { Countdown } from "../ui/Countdown";
import { LongArrow } from "../ui/Icons";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Chip, Eyebrow, PlaceholderBadge } from "../ui/Text";

/**
 * Packages (DESIGN.md §3.12, CONTENT.md §3.12). Prices come from site.ts. After the Early Bird
 * deadline the Early Bird card shows "Early Bird has ended", its CTA is disabled, and the
 * Normal card becomes the featured one.
 */
export function Packages() {
  const { eyebrow, h2, free, earlyBird, normal, footnote, mth103Note } = site.packages;
  const now = useNow();
  const countdown = getCountdown(now);
  const open = countdown.earlyBird;
  const register = buildEnquiry(["mth101", "mth102"], now).whatsappUrl;
  const { pricing } = site;

  return (
    <section id="packages" className="section-y bg-panel">
      <div className="container-x">
        <Eyebrow>{eyebrow}</Eyebrow>
        <StaggerHeading lines={h2} className="h2 text-ink" />

        <ul className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-20">
          <PackageCard eyebrow={free.eyebrow} title={free.title} placeholder={free.placeholder}>
            <p className="text-grey">{free.body}</p>
            <ArrowLink href={whatsappLink(site.builder.templates.none)} className="mt-auto pt-8">
              {free.cta}
            </ArrowLink>
          </PackageCard>

          <PackageCard
            eyebrow={earlyBird.eyebrow}
            title={earlyBird.title}
            featured={open}
            corner={<Chip>{open ? earlyBird.chip : earlyBird.ended}</Chip>}
          >
            <p className="meta text-grey line-through decoration-grey">{naira(pricing.normal.both)}</p>
            <p className={`stat !text-[44px] ${open ? "text-ink" : "text-grey"}`}>{naira(pricing.earlyBird.both)}</p>
            <p className="mt-3 text-grey">{earlyBird.body}</p>
            {open && <Countdown now={now} label="Ends in" className="mt-5" />}
            <div className="mt-auto pt-8">
              {open ? (
                <ArrowLink href={register}>{earlyBird.cta}</ArrowLink>
              ) : (
                <span aria-disabled="true" role="link" className="btn-label inline-flex items-center gap-3 text-grey">
                  {earlyBird.cta}
                  <LongArrow />
                </span>
              )}
            </div>
          </PackageCard>

          <PackageCard eyebrow={normal.eyebrow} title={normal.title} featured={!open}>
            <p className="meta invisible" aria-hidden>
              &nbsp;
            </p>
            <p className="stat !text-[44px] text-ink">{naira(pricing.normal.both)}</p>
            <p className="mt-3 text-grey">{normal.body}</p>
            <ArrowLink href={register} className="mt-auto pt-8">
              {normal.cta}
            </ArrowLink>
          </PackageCard>
        </ul>

        <p className="mt-12 text-center font-medium text-ink">{footnote}</p>
        <p className="mx-auto mt-3 max-w-[560px] text-center text-grey">
          {mth103Note}{" "}
          <a
            href={buildEnquiry(["mth103"], now).whatsappUrl}
            target="_blank"
            rel="noopener"
            className="font-medium text-blue underline underline-offset-4"
          >
            Ask on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}

function PackageCard({
  eyebrow,
  title,
  children,
  featured,
  corner,
  placeholder,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  featured?: boolean;
  corner?: ReactNode;
  placeholder?: boolean;
}) {
  return (
    <li
      className={`relative flex flex-col rounded-[20px] bg-white p-7 transition-[border-color,box-shadow] duration-300 ${
        featured ? "border-[1.5px] border-ink shadow-[6px_6px_0_var(--sky)]" : "border border-line hover:border-sky"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="eyebrow text-blue">{eyebrow}</p>
        {corner}
      </div>
      <h3 className="h3 mt-4 mb-6 text-ink">
        {title}
        <PlaceholderBadge show={!!placeholder} />
      </h3>
      {children}
    </li>
  );
}

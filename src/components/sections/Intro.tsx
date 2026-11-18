import { site } from "@/content/site";
import { Stars } from "../ui/Badges";
import { PillButton } from "../ui/PillButton";
import { Reveal, RevealItem } from "../ui/Reveal";
import { PlaceholderBadge, TwoToneText } from "../ui/Text";

/** Intro (DESIGN.md §3.3): one large two-tone paragraph, the first CTA and a rating badge. */
export function Intro() {
  const { text, cta, rating } = site.intro;
  return (
    <section aria-label="About School of MTH" className="pt-14 pb-[88px] lg:pt-20 lg:pb-36">
      <Reveal className="container-x">
        <RevealItem>
          <TwoToneText text={text} className="lead max-w-[920px]" />
        </RevealItem>
        <RevealItem className="mt-12 flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:gap-10">
          <PillButton href={site.contact.whatsapp}>{cta}</PillButton>
          <div className="flex items-center gap-4">
            <span className="text-[40px] leading-none font-semibold tracking-[-0.03em] text-ink">{rating.score}</span>
            <span className="flex flex-col gap-1.5">
              <span className="meta text-grey">
                {rating.label}
                <PlaceholderBadge show={!!rating.placeholder} />
              </span>
              <Stars />
              <span className="sr-only">{`${rating.score} out of 5`}</span>
            </span>
          </div>
        </RevealItem>
      </Reveal>
    </section>
  );
}

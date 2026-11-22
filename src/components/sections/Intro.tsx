import { site } from "@/content/site";
import { Stars } from "../ui/Badges";
import { Photo } from "../ui/Photo";
import { PillButton } from "../ui/PillButton";
import { Reveal, RevealItem } from "../ui/Reveal";
import { TwoToneText } from "../ui/Text";
import { ThreeBars } from "../ui/ThreeBars";

/**
 * Intro (DESIGN.md §3.3): one large two-tone paragraph, the first CTA and a rating badge,
 * then a wide photo of a full class (added once real photos arrived; see DECISIONS.md).
 */
export function Intro() {
  const { text, cta, rating } = site.intro;
  const band = site.photos.band;
  return (
    <section
      aria-label="About School of MTH"
      className="pt-10 pb-[72px] lg:pt-14 lg:pb-[104px]"
    >
      <Reveal className="container-x">
        <RevealItem>
          <TwoToneText text={text} className="lead max-w-[920px]" />
        </RevealItem>
        <RevealItem className="mt-12 flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:gap-10">
          <PillButton href={site.contact.whatsapp}>{cta}</PillButton>
          <div className="flex items-center gap-4">
            <span className="text-[40px] leading-none font-semibold tracking-[-0.03em] text-ink">
              {rating.score}
            </span>
            <span className="flex flex-col gap-1.5">
              <a href="#reviews" className="meta inline-flex min-h-6 items-center text-grey underline-offset-4 hover:text-ink hover:underline">
                {rating.label} · {site.reviews.score.count.replace("from ", "")}
              </a>
              <Stars />
              <span className="sr-only">{`${rating.score} out of 5`}</span>
            </span>
          </div>
        </RevealItem>
        {!site.assets.band?.placeholder && (
          <RevealItem className="mt-14 lg:mt-20">
            <figure className="relative overflow-hidden rounded-[24px]">
              <Photo
                src={band.src}
                alt={band.alt}
                width={2000}
                height={857}
                className="aspect-[4/3] w-full object-cover object-[62%_50%] sm:aspect-[16/9] lg:aspect-[21/9]"
              />
              <figcaption className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-white/95 py-2 pr-4 pl-3 text-[13px] font-medium text-ink md:bottom-6 md:left-6">
                <ThreeBars />
                {band.caption}
              </figcaption>
            </figure>
          </RevealItem>
        )}
      </Reveal>
    </section>
  );
}

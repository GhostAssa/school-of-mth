import { site } from "@/content/site";
import { HeroLineArt } from "../illustration/HeroLineArt";
import { PauseAnimationsToggle } from "../layout/PauseAnimationsToggle";
import { StaggerHeading } from "../ui/StaggerHeading";
import { ThreeBars } from "../ui/ThreeBars";

/**
 * Hero (DESIGN.md §3.2): white, a staggered three-line H1, the two-line uppercase tagline
 * (the second line led by the horizontal bar mark), then the line-art panorama and the
 * "Pause animations" control. No CTA here: the first one comes in the intro.
 */
export function Hero() {
  const [line1, line2] = site.hero.tagline;
  return (
    <section id="top" aria-label="Introduction" className="pt-16 md:pt-24 lg:pt-28">
      <div className="container-x">
        <StaggerHeading as="h1" trigger="load" lines={site.hero.h1} className="h1 max-w-[1000px] text-ink" />
        <div className="tagline mt-9 text-ink">
          <p>{line1}</p>
          <p className="mt-1 flex items-center gap-4">
            <ThreeBars orientation="horizontal" className="shrink-0" />
            <span>{line2}</span>
          </p>
        </div>
        <div className="mt-12 md:mt-16 lg:mt-12">
          <HeroLineArt />
        </div>
        <div className="mt-3 flex justify-end">
          <PauseAnimationsToggle />
        </div>
      </div>
    </section>
  );
}

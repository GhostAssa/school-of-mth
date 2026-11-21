import { site } from "@/content/site";
import { HeroLineArt } from "../illustration/HeroLineArt";
import { PauseAnimationsToggle } from "../layout/PauseAnimationsToggle";
import { Photo } from "../ui/Photo";
import { StaggerHeading } from "../ui/StaggerHeading";
import { ThreeBars } from "../ui/ThreeBars";

/**
 * Hero (DESIGN.md §3.2): white, a staggered three-line H1, the two-line uppercase tagline
 * (the second line led by the horizontal bar mark), then the line-art panorama and the
 * "Pause animations" control. No CTA here: the first one comes in the intro.
 * On wide screens, a small photo cluster fills the space beside the headline.
 */
export function Hero() {
  const [line1, line2] = site.hero.tagline;
  const photos =
    !site.assets.tutor.placeholder && !site.assets.classes[7]?.placeholder;
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="pt-16 md:pt-24 lg:pt-28"
    >
      <div className="container-x">
        <div className="xl:flex xl:items-start xl:justify-between xl:gap-10">
          <div className="xl:min-w-0 xl:flex-1">
            <StaggerHeading
              as="h1"
              trigger="load"
              lines={site.hero.h1}
              className="h1 max-w-[1000px] text-ink"
            />
            <div className="tagline mt-9 text-ink">
              <p>{line1}</p>
              <p className="mt-1 flex items-center gap-4">
                <ThreeBars orientation="horizontal" className="shrink-0" />
                <span>{line2}</span>
              </p>
            </div>
          </div>
          {photos && <HeroPhotos />}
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

/** RichProff's portrait with a class close-up overlapping it (xl and up only). */
function HeroPhotos() {
  return (
    <div
      aria-hidden
      className="relative hidden h-[380px] w-[300px] shrink-0 xl:block"
    >
      <div className="absolute top-0 right-0 w-[220px] rotate-[2.5deg] rounded-[24px] bg-white p-2 shadow-[6px_6px_0_var(--sky)] ring-1 ring-line">
        <Photo
          src="/photos/tutor"
          alt=""
          width={1200}
          height={1500}

          className="aspect-[4/5] w-full rounded-[18px] object-cover"
        />
      </div>
      <div className="absolute bottom-0 left-0 w-[180px] -rotate-[4deg] rounded-[20px] bg-white p-2 shadow-[6px_6px_0_var(--navy)] ring-1 ring-line">
        <Photo
          src="/photos/class-8"
          alt=""
          width={800}
          height={600}
          className="aspect-[4/3] w-full rounded-[14px] object-cover"
        />
      </div>
      <span className="absolute right-4 bottom-6 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[12px] font-medium tracking-[0.08em] text-white uppercase">
        <span className="h-2 w-2 rounded-full bg-sky" />
        Classes start 22 Jan 2027
      </span>
    </div>
  );
}

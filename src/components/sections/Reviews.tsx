import { site } from "@/content/site";
import { InitialAvatar, Stars } from "../ui/Badges";
import { Carousel } from "../ui/Carousel";
import { ArrowRight } from "../ui/Icons";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Eyebrow, PlaceholderBadge } from "../ui/Text";
import { Photo } from "../ui/Photo";
import { ThreeBars } from "../ui/ThreeBars";

/** Reviews (DESIGN.md §3.9): a huge score, stars, a count, then the review carousel. */
export function Reviews() {
  const { eyebrow, h2, score, items, disclaimer } = site.reviews;
  return (
    <section id="reviews" className="section-y overflow-x-clip bg-panel">
      <div className="container-x">
        <Eyebrow>{eyebrow}</Eyebrow>
        <StaggerHeading lines={h2} className="h2 text-ink" />

        <div className="mt-12 flex items-center justify-between gap-12 lg:mt-16">
          <div>
            <div className="flex items-center gap-5">
              <p className="score text-ink">
                {score.value}
                <span className="sr-only"> out of 5</span>
              </p>
              <Stars size={22} />
            </div>
            <p className="mt-3 text-grey">
              {score.count}
              <PlaceholderBadge show={!!score.placeholder} />
            </p>
          </div>
          {!site.assets.classes[4]?.placeholder && (
            <Photo
              src="/photos/class-5"
              alt={site.pastClasses.photoAlts[4]}
              width={800}
              height={600}
              className="hidden aspect-[16/9] w-full max-w-[520px] rounded-[24px] object-cover lg:block"
            />
          )}
        </div>

        <div className="mt-12">
          <Carousel label="Student reviews">
            {items.map((review, i) => (
              <figure
                key={review.name}
                className="flex h-full min-h-[260px] flex-col justify-between gap-8 rounded-[20px] bg-white p-7"
              >
                <blockquote className="text-[17px] leading-relaxed text-ink">
                  <p>{review.quote}</p>
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <InitialAvatar name={review.name} index={i} />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-semibold text-ink">
                      {review.name}
                      <PlaceholderBadge show={!!review.placeholder} />
                    </span>
                    <span className="meta text-grey">{review.meta}</span>
                  </span>
                  <ArrowRight size={20} className="shrink-0 text-blue" />
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </div>

        <div className="mt-12 flex items-end justify-between gap-8">
          <p className="meta max-w-[520px] text-grey">
            {disclaimer.text}
            <PlaceholderBadge show={!!disclaimer.placeholder} />
          </p>
          <ThreeBars size="divider" className="shrink-0" />
        </div>
      </div>
    </section>
  );
}

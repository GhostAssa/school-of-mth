import { site } from "@/content/site";
import { InitialAvatar, Stars } from "../ui/Badges";
import { Carousel } from "../ui/Carousel";
import { Photo } from "../ui/Photo";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Eyebrow } from "../ui/Text";
import { ThreeBars } from "../ui/ThreeBars";

/**
 * Reviews (DESIGN.md §3.9): the overall score and star breakdown, both calculated from every
 * rating on the student feedback form (site.ts), then the review carousel.
 */
export function Reviews() {
  const { eyebrow, h2, score, items, disclaimer } = site.reviews;
  const total = score.ratings.length;
  return (
    <section id="reviews" className="section-y overflow-x-clip bg-panel">
      <div className="container-x">
        <Eyebrow>{eyebrow}</Eyebrow>
        <StaggerHeading lines={h2} className="h2 text-ink" />

        <div className="mt-12 flex items-center justify-between gap-12 lg:mt-16">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-12">
            <div>
              <div className="flex items-center gap-5">
                <p className="score text-ink">
                  {score.value}
                  <span className="sr-only"> out of 5</span>
                </p>
                <Stars size={22} value={Number(score.value)} />
              </div>
              <p className="mt-3 text-grey">{score.count}</p>
            </div>

            {/* Star breakdown: how many students gave each rating. */}
            <dl className="w-full space-y-2 sm:w-[280px]" aria-label="Rating breakdown">
              {score.breakdown.map(({ stars, count }) => (
                <div key={stars} className="flex items-center gap-3 text-[13px]">
                  <dt className="w-8 shrink-0 font-medium text-ink">{stars}★</dt>
                  <dd className="flex flex-1 items-center gap-3">
                    <span className="block h-2 flex-1 overflow-hidden rounded-full bg-line">
                      <span
                        className="block h-full rounded-full bg-blue"
                        style={{ width: `${(count / total) * 100}%` }}
                      />
                    </span>
                    <span className="w-4 text-right text-grey tabular-nums">{count}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {!site.assets.classes[4]?.placeholder && (
            <Photo
              src="/photos/class-5"
              alt={site.pastClasses.photoAlts[4]}
              width={800}
              height={600}
              className="hidden aspect-[16/10] w-full max-w-[380px] rounded-[24px] object-cover xl:block"
            />
          )}
        </div>

        <div className="mt-12">
          <Carousel label="Student reviews">
            {items.map((review, i) => (
              <figure
                key={review.name}
                className="relative flex h-full min-h-[280px] flex-col justify-between gap-6 rounded-[20px] bg-white p-7"
              >
                <div>
                  <Stars size={15} value={review.rating} />
                  <span className="sr-only">{`Rated ${review.rating} out of 5`}</span>
                  <blockquote className="mt-4 text-[17px] leading-relaxed text-ink">
                    <p>“{review.quote}”</p>
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-3">
                  <InitialAvatar name={review.name} index={i} />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-semibold text-ink">{review.name}</span>
                    <span className="meta text-grey">{review.meta}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </div>

        <div className="mt-12 flex items-end justify-between gap-8">
          <p className="meta max-w-[520px] text-grey">{disclaimer.text}</p>
          <ThreeBars size="divider" className="shrink-0" />
        </div>
      </div>
    </section>
  );
}

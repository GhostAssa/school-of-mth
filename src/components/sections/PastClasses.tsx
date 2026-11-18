import { site } from "@/content/site";
import { Photo, PhotoPlaceholder } from "../ui/Photo";
import { Reveal, RevealItem } from "../ui/Reveal";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Chip, Eyebrow, PlaceholderBadge } from "../ui/Text";

/** Past classes (DESIGN.md §3.11): two featured cards, then a swipeable row of small cards. */
export function PastClasses() {
  const p = site.pastClasses;
  const hasPhoto = (i: number) => !!site.assets.classes[i] && !site.assets.classes[i].placeholder;
  return (
    <section aria-label="Past classes" className="section-y overflow-x-clip">
      <div className="container-x">
        <Eyebrow>{p.eyebrow}</Eyebrow>
        <StaggerHeading lines={p.h2} className="h2 text-ink" />
        <p className="mt-6 text-grey">{p.line}</p>

        <Reveal as="ul" className="mt-12 grid gap-8 md:grid-cols-2 md:gap-6 lg:mt-16">
          {p.featured.map((card, i) => (
            <RevealItem as="li" key={card.title}>
              {hasPhoto(i) ? (
                <Photo
                  src={`/photos/class-${i + 1}`}
                  alt={p.photoAlts[i]}
                  width={1600}
                  height={1000}
                  className="aspect-[16/10] w-full rounded-[20px] object-cover"
                />
              ) : (
                <PhotoPlaceholder index={i} label={card.title} className="aspect-[16/10] w-full rounded-[20px]" />
              )}
              <h3 className="h3 mt-6 text-ink">
                {card.title}
                <PlaceholderBadge show={!!card.placeholder} />
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {card.chips.map((chip) => (
                  <Chip key={chip}>{chip}</Chip>
                ))}
              </div>
            </RevealItem>
          ))}
        </Reveal>

        <div className="mt-16 flex items-baseline justify-between gap-4 lg:mt-24">
          <h3 className="eyebrow text-blue">{p.moreLabel}</h3>
          <p className="meta text-grey">
            {p.moreMeta.text}
            <PlaceholderBadge show={!!p.moreMeta.placeholder} />
          </p>
        </div>
        <ul
          tabIndex={0}
          aria-label="More classes, scroll sideways"
          className="no-scrollbar -mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 md:gap-5"
        >
          {p.more.list.map((card, i) => (
            <li key={card.title} className="w-[64vw] max-w-[260px] shrink-0 snap-start md:w-[260px]">
              {hasPhoto(i + 2) ? (
                <Photo
                  src={`/photos/class-${i + 3}`}
                  alt={p.photoAlts[i + 2]}
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full rounded-[20px] object-cover"
                />
              ) : (
                <PhotoPlaceholder index={i + 2} label={card.title} className="aspect-[4/3] w-full rounded-[20px]" />
              )}
              <p className="mt-4 font-semibold text-ink">{card.title}</p>
              <Chip className="mt-2">{card.chip}</Chip>
            </li>
          ))}
        </ul>
        <PlaceholderBadge show={!!p.more.placeholder} className="!ml-0" />
      </div>
    </section>
  );
}

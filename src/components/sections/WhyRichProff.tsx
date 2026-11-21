import { site } from "@/content/site";
import { Reveal, RevealItem } from "../ui/Reveal";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Eyebrow } from "../ui/Text";
import { Photo } from "../ui/Photo";
import { VALUE_ICONS } from "../ui/ValueIcons";

// Varied chip sizes (13–17px) for the loose word cloud.
const SIZES = [
  "text-[15px]",
  "text-[13px]",
  "text-[17px]",
  "text-[14px]",
  "text-[16px]",
  "text-[13px]",
  "text-[17px]",
  "text-[15px]",
  "text-[14px]",
];

/**
 * Why RichProff (DESIGN.md §3.8), in his students' words: three attributed quotes from the
 * feedback form, then a cloud of the words students used, beside a class photo.
 */
export function WhyRichProff() {
  const { eyebrow, h2, cards, words } = site.why;
  return (
    <section aria-label="Why RichProff" className="wash wash-bl section-y">
      <div className="container-x">
        <Eyebrow>{eyebrow}</Eyebrow>
        <StaggerHeading lines={h2} className="h2 text-ink" />

        <Reveal
          as="ul"
          className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20 lg:gap-6"
        >
          {cards.map((card) => {
            const Icon = VALUE_ICONS[card.icon];
            return (
              <RevealItem
                as="li"
                key={card.title}
                className="rounded-[20px] border border-line bg-white p-7 transition-colors duration-300 hover:border-sky"
              >
                <Icon />
                <h3 className="h3 mt-8 text-ink">{card.title}</h3>
                <blockquote className="mt-3 text-grey">“{card.quote}”</blockquote>
                <p className="eyebrow mt-5 text-blue">— {card.by}</p>
              </RevealItem>
            );
          })}
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-16">
          <div>
            <ul
              aria-label="Words students used"
              className="flex max-w-[860px] flex-wrap items-center gap-x-3 gap-y-3.5"
            >
              {words.list.map((word, i) => (
                <li
                  key={word}
                  className={`rounded-full bg-ice px-4 py-2 leading-none font-medium tracking-[0.04em] text-blue uppercase ${SIZES[i % SIZES.length]}`}
                >
                  {word}
                </li>
              ))}
            </ul>
            <p className="meta mt-5 text-grey">{words.caption}</p>
          </div>
          {!site.assets.classes[3]?.placeholder && (
            <Photo
              src="/photos/class-4"
              alt={site.pastClasses.photoAlts[3]}
              width={800}
              height={600}
              className="aspect-[16/10] w-full rounded-[24px] object-cover"
            />
          )}
        </div>
      </div>
    </section>
  );
}

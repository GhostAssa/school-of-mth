import { site } from "@/content/site";
import { Reveal, RevealItem } from "../ui/Reveal";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Eyebrow, PlaceholderBadge } from "../ui/Text";
import { VALUE_ICONS } from "../ui/ValueIcons";

// Varied chip sizes (13–17px) for the loose word cloud.
const SIZES = ["text-[15px]", "text-[13px]", "text-[17px]", "text-[14px]", "text-[16px]", "text-[13px]", "text-[17px]", "text-[15px]"];

/** Why RichProff (DESIGN.md §3.8): three icon cards, then a wrapping cloud of word chips. */
export function WhyRichProff() {
  const { eyebrow, h2, cards, words } = site.why;
  return (
    <section aria-label="Why RichProff" className="wash wash-bl section-y">
      <div className="container-x">
        <Eyebrow>{eyebrow}</Eyebrow>
        <StaggerHeading lines={h2} className="h2 text-ink" />

        <Reveal as="ul" className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20 lg:gap-6">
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
                <p className="mt-3 text-grey">{card.body}</p>
              </RevealItem>
            );
          })}
        </Reveal>

        <ul aria-label="In a few words" className="mt-12 flex max-w-[860px] flex-wrap items-center gap-x-3 gap-y-3.5 lg:mt-16">
          {words.list.map((word, i) => (
            <li
              key={word}
              className={`rounded-full bg-ice px-4 py-2 leading-none font-medium tracking-[0.04em] text-blue uppercase ${SIZES[i % SIZES.length]}`}
            >
              {word}
            </li>
          ))}
        </ul>
        <PlaceholderBadge show={!!words.placeholder} className="mt-3 !ml-0" />
      </div>
    </section>
  );
}

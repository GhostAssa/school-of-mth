import { site } from "@/content/site";
import { Chip } from "../ui/Chip";
import { ChatIcon, IntegralIcon, PapersTickIcon, SquaredIcon } from "../ui/Icons";
import { PlaceholderBadge } from "../ui/PlaceholderBadge";
import { Reveal, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const icons = { squared: SquaredIcon, integral: IntegralIcon, papers: PapersTickIcon, chat: ChatIcon };

/** "Specialized in…" block: MTH101/MTH102 cards are primary (ink, blue chip, grid paper on hover). */
export function Courses() {
  const { coursesSection } = site;
  return (
    <section id="courses" aria-labelledby="courses-title" className="section-y cv-auto bg-paper">
      <div className="container-x">
        <SectionHeading id="courses-title" eyebrow={coursesSection.eyebrow} title={coursesSection.h2} />
        <Reveal as="ul" className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-4 md:gap-5">
          {coursesSection.cards.map((card) => {
            const Icon = icons[card.icon];
            const dark = card.primary;
            return (
              <RevealItem as="li" key={card.chip}>
                <article
                  className={`group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[24px] border p-6 transition-[transform,border-color] duration-500 ease-[var(--ease)] hover:-translate-y-1 hover:border-blue/40 md:p-8 ${dark ? "border-line bg-ink text-white" : "border-black/[0.08] bg-paper-2 text-black"}`}
                >
                  {dark && <div aria-hidden className="grid-drift absolute inset-0" />}
                  <div className="relative flex items-start justify-between">
                    <Chip accent={dark} surface={dark ? "dark" : "light"}>
                      {card.chip}
                    </Chip>
                    <Icon size={32} className="text-blue" />
                  </div>
                  <h3 className="h3 relative mt-12">
                    {card.title} <PlaceholderBadge show={!!card.placeholder} />
                  </h3>
                  <p className={`relative mt-3 ${dark ? "text-grey" : "text-grey-dark"}`}>{card.description}</p>
                  {card.topics && (
                    <ul
                      className={`relative mt-auto flex flex-wrap gap-x-2 gap-y-1 border-t pt-5 font-mono text-[12px] ${dark ? "border-line text-blue-soft" : "border-black/[0.08] text-grey-dark"}`}
                    >
                      {card.topics.items.map((topic, i) => (
                        <li key={topic}>
                          {topic}
                          {i < card.topics!.items.length - 1 && (
                            <span aria-hidden className="ml-2 text-grey">
                              ·
                            </span>
                          )}
                        </li>
                      ))}
                      {card.topics.placeholder && process.env.NODE_ENV !== "production" && (
                        <li>
                          <PlaceholderBadge />
                        </li>
                      )}
                    </ul>
                  )}
                </article>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

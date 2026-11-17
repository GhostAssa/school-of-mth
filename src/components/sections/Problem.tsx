import { site } from "@/content/site";
import { Card } from "../ui/Card";
import { BookIcon, BubbleQuestionIcon, ClockBoltIcon, TrendDownIcon } from "../ui/Icons";
import { Reveal, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const icons = { book: BookIcon, clock: ClockBoltIcon, bubble: BubbleQuestionIcon, trend: TrendDownIcon };

export function Problem() {
  const { problem } = site;
  return (
    <section aria-labelledby="problem-title" className="section-y bg-paper lg:pt-[200px]">
      <div className="container-x">
        <SectionHeading id="problem-title" title={problem.h2} intro={problem.intro} />
        <Reveal as="ul" className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 md:gap-5">
          {problem.cards.map((card) => {
            const Icon = icons[card.icon];
            return (
              <RevealItem as="li" key={card.title}>
                <Card className="h-full">
                  <Icon size={40} className="text-blue" />
                  <h3 className="h3 mt-10 md:mt-16">{card.title}</h3>
                  <p className="mt-3 max-w-[440px] text-grey-dark">{card.body}</p>
                </Card>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

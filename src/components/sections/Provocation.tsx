import { site } from "@/content/site";
import { Reveal, RevealItem } from "../ui/Reveal";
import { Eyebrow, TwoToneText } from "../ui/Text";
import { FillText } from "./FillText";

/**
 * Provocation (DESIGN.md §3.4): the only dark section. Three numbered rhetorical questions;
 * the third is the hero of the section and its question fills to --sky as it scrolls past.
 */
export function Provocation() {
  const { eyebrow, h2, items, closing } = site.provocation;
  return (
    <section aria-label="What do you want from a maths tutorial?" className="night-glow section-y text-white">
      <div className="container-x">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <TwoToneText as="h2" text={h2} dark className="h2 max-w-[820px]" />

        <ol className="mt-14 lg:mt-20">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.num} className="border-t border-white/12 py-10 lg:py-14">
                <Reveal className="grid gap-4 lg:grid-cols-[120px_1fr] lg:gap-8">
                  <RevealItem>
                    <span className="font-mono text-[14px] text-grey-light">{item.num}</span>
                  </RevealItem>
                  <div className="max-w-[860px]">
                    {last ? (
                      <FillText className="h2">{item.question}</FillText>
                    ) : (
                      <RevealItem>
                        <h3 className="h3 text-white">{item.question}</h3>
                      </RevealItem>
                    )}
                    <RevealItem>
                      <p className={`mt-4 max-w-[680px] ${last ? "text-white" : "text-grey-light"}`}>{item.answer}</p>
                    </RevealItem>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <p className="border-t border-white/12 pt-10 text-[19px] font-semibold text-white lg:pt-14 lg:text-[21px]">
          {closing}
        </p>
      </div>
    </section>
  );
}

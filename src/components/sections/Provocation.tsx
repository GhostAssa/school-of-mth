import { site } from "@/content/site";
import { Reveal, RevealItem } from "../ui/Reveal";
import { Eyebrow, TwoToneText } from "../ui/Text";
import { FillText } from "./FillText";

/**
 * Provocation (DESIGN.md §3.4): the only dark section. Three numbered rhetorical questions;
 * the third is the hero of the section and its question fills to --sky as it scrolls past.
 * Behind it, when a class photo exists, the photo at 20% under a --night gradient.
 */
export function Provocation() {
  const { eyebrow, h2, items, closing } = site.provocation;
  return (
    <section
      aria-label="What do you want from a maths tutorial?"
      className="night-glow section-y relative isolate overflow-hidden text-white"
    >
      {!site.assets.provocation?.placeholder && (
        // IMAGERY.md §3: a class photo at 20%, greyscale and blurred, under a --night gradient.
        <div aria-hidden className="absolute inset-0 -z-10">
          <picture>
            <source srcSet="/photos/provocation.avif" type="image/avif" />
            <source srcSet="/photos/provocation.webp" type="image/webp" />
            <img
              width={1600}
              height={900}
              src="/photos/provocation.jpg"
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover opacity-20"
            />
          </picture>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--night)_0%,rgb(7_11_24/0.55)_45%,var(--night)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_100%_100%,rgb(10_31_92/0.9),transparent_70%)]" />
        </div>
      )}
      <div className="container-x">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <TwoToneText as="h2" text={h2} dark className="h2 max-w-[820px]" />

        <ol className="mt-14 lg:mt-20">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li
                key={item.num}
                className="border-t border-white/12 py-10 lg:py-14"
              >
                <Reveal className="grid gap-4 lg:grid-cols-[120px_1fr] lg:gap-8">
                  <RevealItem>
                    <span className="font-mono text-[14px] text-grey-light">
                      {item.num}
                    </span>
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
                      <p
                        className={`mt-4 max-w-[680px] ${last ? "text-white" : "text-grey-light"}`}
                      >
                        {item.answer}
                      </p>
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

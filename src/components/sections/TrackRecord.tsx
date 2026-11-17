import { site } from "@/content/site";
import { Reveal, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { StatCounter } from "../ui/StatCounter";

/** Hard edge from light to dark; four counters split by vertical hairlines over grid paper. */
export function TrackRecord() {
  const { trackRecord } = site;
  return (
    <section id="track-record" aria-labelledby="track-title" className="grid-paper section-y relative bg-ink text-white">
      <div className="container-x">
        <SectionHeading id="track-title" surface="dark" eyebrow={trackRecord.eyebrow} title={trackRecord.h2} />
        <Reveal as="ul" className="mt-14 grid grid-cols-2 border-t border-line md:mt-20 lg:grid-cols-4 lg:border-t-0">
          {trackRecord.stats.map((stat) => (
            <RevealItem
              as="li"
              key={stat.label}
              className="border-b border-line even:border-l lg:border-b-0 lg:border-l lg:first:border-l-0"
            >
              <StatCounter stat={stat} />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

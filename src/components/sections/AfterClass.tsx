import { site } from "@/content/site";
import { Reveal, RevealItem } from "../ui/Reveal";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Photo } from "../ui/Photo";
import { Eyebrow, PlaceholderBadge, TwoToneText } from "../ui/Text";

/** After class (DESIGN.md §3.7): three hairline-separated items in a column. */
export function AfterClass() {
  const { eyebrow, h2, text, items } = site.afterClass;
  return (
    <section aria-label="Support after class" className="section-y">
      <div className="container-x">
        <Eyebrow>{eyebrow}</Eyebrow>
        <StaggerHeading lines={h2} className="h2 text-ink" />
        <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <TwoToneText text={text} className="max-w-[520px]" />
            <PlaceholderBadge show={!!items.placeholder} className="!ml-0" />
            {!site.assets.classes[6]?.placeholder && (
              <Photo
                src="/photos/class-7"
                alt={site.pastClasses.photoAlts[6]}
                width={800}
                height={600}
                className="mt-10 aspect-[4/3] w-full max-w-[520px] rounded-[24px] object-cover"
              />
            )}
          </div>
          <Reveal as="ul" className="border-t border-line">
            {items.list.map((item) => (
              <RevealItem
                as="li"
                key={item.title}
                className="border-b border-line py-8"
              >
                <h3 className="h3 text-ink">{item.title}</h3>
                <p className="mt-2 text-grey">{item.body}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

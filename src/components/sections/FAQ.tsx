import { site } from "@/content/site";
import { Accordion } from "../ui/Accordion";
import { PillButton } from "../ui/PillButton";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Photo } from "../ui/Photo";
import { Eyebrow } from "../ui/Text";

/** FAQ (DESIGN.md §3.14): heading, line and pill on the left; the accordion on the right. */
export function FAQ() {
  const { eyebrow, h2, line, pill, items } = site.faq;
  return (
    <section id="faq" className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <StaggerHeading lines={h2} className="h2 text-ink" />
          <p className="mt-6 text-grey">{line}</p>
          <PillButton
            href={site.contact.whatsapp}
            variant="outline"
            className="mt-10"
          >
            {pill}
          </PillButton>
          {!site.assets.classes[2]?.placeholder && (
            <Photo
              src="/photos/class-3"
              alt={site.pastClasses.photoAlts[2]}
              width={800}
              height={600}
              className="mt-12 hidden aspect-[4/3] w-full max-w-[440px] rounded-[24px] object-cover lg:block"
            />
          )}
        </div>
        <Accordion items={items} />
      </div>
    </section>
  );
}

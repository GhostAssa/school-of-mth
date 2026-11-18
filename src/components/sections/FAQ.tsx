import { site } from "@/content/site";
import { Accordion } from "../ui/Accordion";
import { PillButton } from "../ui/PillButton";
import { StaggerHeading } from "../ui/StaggerHeading";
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
          <PillButton href={site.contact.whatsapp} variant="outline" className="mt-10">
            {pill}
          </PillButton>
        </div>
        <Accordion items={items} />
      </div>
    </section>
  );
}

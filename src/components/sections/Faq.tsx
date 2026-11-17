import { site } from "@/content/site";
import { Accordion } from "../ui/Accordion";
import { Button } from "../ui/Button";
import { Reveal, RevealItem } from "../ui/Reveal";

export function Faq() {
  const { faq } = site;
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y cv-auto bg-paper">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-40 lg:self-start">
          <RevealItem as="h2" id="faq-title" className="display-l text-black">
            {faq.h2}
          </RevealItem>
          <RevealItem as="p" className="body-l mt-6 max-w-[420px] text-grey-dark">
            {faq.line}
          </RevealItem>
          <RevealItem className="mt-8">
            <Button href={site.contact.whatsapp}>{faq.cta}</Button>
          </RevealItem>
        </Reveal>
        <Accordion items={faq.items} />
      </div>
    </section>
  );
}

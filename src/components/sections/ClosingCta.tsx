import { site } from "@/content/site";
import { Logo } from "../brand/Logo";
import { Button } from "../ui/Button";
import { PhoneIcon, WhatsAppIcon } from "../ui/Icons";
import { Reveal, RevealItem } from "../ui/Reveal";

export function ClosingCta() {
  const { closing } = site;
  return (
    <section aria-labelledby="closing-title" className="grid-paper section-y cv-auto bg-ink text-white">
      <Reveal className="container-x flex flex-col items-start">
        <RevealItem as="h2" id="closing-title" className="display-break max-w-[12ch] text-[clamp(52px,9vw,140px)]">
          <span className="text-grey">{closing.h2.muted}</span> <span>{closing.h2.main}</span>
        </RevealItem>
        <RevealItem as="p" className="body-l mt-8 text-blue-soft">
          {closing.sub}
        </RevealItem>
        <RevealItem className="mt-10 flex flex-wrap items-center gap-6">
          <Button href={site.contact.whatsapp} surface="dark" avatar>
            {closing.cta}
          </Button>
          <a href={site.contact.tel} className="label inline-flex items-center gap-2 text-grey transition-colors hover:text-white">
            <PhoneIcon size={16} />
            {closing.line}
          </a>
        </RevealItem>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const { footer } = site;
  return (
    <footer className="border-t border-line bg-ink pt-16 pb-28 text-white md:pb-16">
      <div className="container-x flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-5">
          <Logo tone="dark" />
          <p className="max-w-[320px] text-grey">{footer.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {footer.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
                >
                  {link.label === "WhatsApp" && <WhatsAppIcon size={16} className="text-blue" />}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-x mt-14 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[12px] text-grey md:flex-row md:justify-between">
        <a href={site.contact.tel} className="hover:text-white">
          {site.contact.phone}
        </a>
        <span>{footer.copyright}</span>
      </div>
    </footer>
  );
}

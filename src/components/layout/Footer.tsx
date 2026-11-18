import { site } from "@/content/site";
import { Logo } from "../brand/Logo";
import { ArrowLink } from "../ui/ArrowLink";
import { PhoneIcon, WhatsAppIcon } from "../ui/Icons";
import { ThreeBars } from "../ui/ThreeBars";
import { PauseAnimationsToggle } from "./PauseAnimationsToggle";

/** Footer (DESIGN.md §3.16): --panel, logo, arrow links, contact, then © and the pause toggle. */
export function Footer() {
  const f = site.footer;
  return (
    <footer className="bg-panel pt-20 pb-10 lg:pt-28">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Logo />
            <p className="meta mt-5 max-w-[300px] text-grey">{f.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-8">
              {f.links.map((link) => (
                <li key={link.label}>
                  <ArrowLink href={link.href}>{link.label}</ArrowLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-10">
          <a href={site.contact.tel} className="inline-flex min-h-11 items-center gap-2 font-medium text-ink hover:text-blue">
            <PhoneIcon size={18} />
            {site.contact.phone}
          </a>
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center gap-2 font-medium text-ink hover:text-blue"
          >
            <WhatsAppIcon size={18} />
            WhatsApp
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="meta text-grey">{f.copyright}</p>
          <div className="flex items-center gap-6">
            <PauseAnimationsToggle />
            <ThreeBars size="divider" />
          </div>
        </div>
      </div>
    </footer>
  );
}

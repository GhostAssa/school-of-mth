import { site } from "@/content/site";
import { ChevronsIcon, WhatsAppIcon } from "./Icons";

/** Fixed bottom-right: round WhatsApp button + dark "Enroll now" pill. */
export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2 md:right-6 md:bottom-6">
      <a
        href={site.contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with RichProff on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue shadow-[0_8px_30px_rgba(5,7,13,0.25)] transition-transform duration-300 hover:-translate-y-0.5"
      >
        <WhatsAppIcon size={24} />
      </a>
      <a
        href="#pricing"
        className="group/fab inline-flex h-12 items-center gap-2 rounded-full border border-line bg-ink px-5 text-sm font-medium text-white shadow-[0_8px_30px_rgba(5,7,13,0.25)] transition-colors hover:bg-ink-3"
      >
        {site.nav.cta}
        <ChevronsIcon size={14} className="transition-transform duration-300 group-hover/fab:translate-x-1" />
      </a>
    </div>
  );
}

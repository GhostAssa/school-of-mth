import { site } from "@/content/site";
import { ArrowLink } from "../ui/ArrowLink";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Eyebrow } from "../ui/Text";

/**
 * Promo showcase (DESIGN.md §3.13): four CSS-drawn phone frames (white body, ink outline,
 * sky offset shadow) showing the exported promo panels, each with a Download link.
 */
export function PromoShowcase() {
  const { eyebrow, h2, line, panels, download } = site.promo;
  return (
    <section aria-label="Share School of MTH" className="section-y overflow-x-clip">
      <div className="container-x">
        <Eyebrow>{eyebrow}</Eyebrow>
        <StaggerHeading lines={h2} className="h2 text-ink" />
        <p className="mt-6 text-grey">{line}</p>

        <ul
          tabIndex={0}
          aria-label="Promo screens, scroll sideways on small screens"
          className="no-scrollbar -mx-6 mt-12 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pt-1 pb-3 lg:mt-16 lg:grid lg:grid-cols-4 lg:overflow-visible"
        >
          {panels.map((panel, i) => (
            <li key={panel.alt} className="flex w-[62vw] max-w-[260px] shrink-0 snap-start flex-col items-center lg:w-auto lg:max-w-none">
              <div className="w-full rounded-[44px] border-[1.5px] border-ink bg-white p-[10px] shadow-[4px_4px_0_var(--sky)]">
                <img
                  src={`/promo/panel-${i + 1}.png`}
                  alt={panel.alt}
                  width={1080}
                  height={1920}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[9/16] w-full rounded-[34px] border border-line object-cover"
                />
              </div>
              <ArrowLink
                href={`/promo/panel-${i + 1}.png`}
                download={`school-of-mth-${i + 1}.png`}
                ariaLabel={`${download} promo screen ${i + 1}`}
                className="mt-6"
              >
                {download}
              </ArrowLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

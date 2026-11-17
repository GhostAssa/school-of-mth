import type { TwoTone } from "@/content/site";
import { Reveal, RevealItem } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: TwoTone;
  surface?: "light" | "dark";
  intro?: string;
  id?: string;
  className?: string;
};

/**
 * Two-tone section heading: the first half muted, the key words in full black/white.
 * On light sections the muted half uses --grey-dark so it passes WCAG AA (see DECISIONS.md).
 */
export function SectionHeading({ eyebrow, title, surface = "light", intro, id, className = "" }: Props) {
  const muted = surface === "light" ? "text-grey-dark" : "text-grey";
  const main = surface === "light" ? "text-black" : "text-white";
  return (
    <Reveal as="header" className={`max-w-[880px] ${className}`}>
      {eyebrow && (
        <RevealItem as="p" className={`label mb-6 flex items-center gap-2 ${muted}`}>
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-blue" />
          {eyebrow}
        </RevealItem>
      )}
      <RevealItem as="h2" id={id} className="display-l text-balance">
        <span className={muted}>
          {title.muted}
        </span>{" "}
        <span className={main}>{title.main}</span>
      </RevealItem>
      {intro && (
        <RevealItem as="p" className={`body-l mt-6 max-w-[640px] ${muted}`}>
          {intro}
        </RevealItem>
      )}
    </Reveal>
  );
}

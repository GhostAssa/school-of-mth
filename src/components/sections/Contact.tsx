import { site } from "@/content/site";
import { InitialAvatar } from "../ui/Badges";
import { Photo } from "../ui/Photo";
import { PillButton } from "../ui/PillButton";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Eyebrow, TwoToneText } from "../ui/Text";

/**
 * Contact (DESIGN.md §3.15): the person-first close. "You talk straight to me."
 * On wider screens, RichProff at the whiteboard fills the right-hand column.
 */
export function Contact() {
  const c = site.contactSection;
  const hasPhoto = !site.assets.tutor.placeholder;
  const hasBoard = !site.assets.classes[2]?.placeholder;
  return (
    <section id="contact" className="wash wash-br section-y">
      <div className="container-x grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-20">
        <div>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <StaggerHeading lines={c.h2} className="h2 text-ink" />
          <TwoToneText text={c.text} className="lead measure mt-8 !text-[19px] md:!text-[22px]" />
          <PillButton href={site.contact.whatsapp} className="mt-10">
            {c.cta}
          </PillButton>

          <div className="mt-12 flex items-center gap-4">
            {hasPhoto ? (
              <img
                src="/brand/avatar.png"
                alt=""
                width={56}
                height={56}
                loading="lazy"
                className="h-14 w-14 rounded-full object-cover"
              />
            ) : (
              <InitialAvatar initials="RP" size={56} index={2} />
            )}
            <div>
              <p className="font-semibold text-ink">{site.tutor.name}</p>
              <p className="meta text-grey">{c.personLine}</p>
            </div>
          </div>
        </div>

        {hasBoard && (
          <figure className="relative">
            <Photo
              src="/photos/board"
              alt="RichProff working through a calculus problem on the whiteboard during a class"
              width={1000}
              height={1000}
              className="aspect-[4/3] w-full rounded-[24px] object-cover shadow-[8px_8px_0_var(--sky)] md:aspect-square"
            />
            <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[13px] font-medium text-ink">
              <span className="h-2 w-2 rounded-full bg-blue-bright" />
              RichProff, mid-class
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}

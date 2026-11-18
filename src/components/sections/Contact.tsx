import { site } from "@/content/site";
import { InitialAvatar } from "../ui/Badges";
import { PillButton } from "../ui/PillButton";
import { StaggerHeading } from "../ui/StaggerHeading";
import { Eyebrow, TwoToneText } from "../ui/Text";

/** Contact (DESIGN.md §3.15): the person-first close. "You talk straight to me." */
export function Contact() {
  const c = site.contactSection;
  const hasPhoto = !site.assets.tutor.placeholder;
  return (
    <section id="contact" className="wash wash-br section-y">
      <div className="container-x">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <StaggerHeading lines={c.h2} className="h2 text-ink" />
        <TwoToneText text={c.text} className="lead measure mt-8 !text-[19px] md:!text-[22px]" />
        <PillButton href={site.contact.whatsapp} className="mt-10">
          {c.cta}
        </PillButton>

        <div className="mt-12 flex items-center gap-4">
          {hasPhoto ? (
            <img src="/brand/avatar.png" alt="" width={56} height={56} loading="lazy" className="h-14 w-14 rounded-full object-cover" />
          ) : (
            <InitialAvatar initials="RP" size={56} index={2} />
          )}
          <div>
            <p className="font-semibold text-ink">{site.tutor.name}</p>
            <p className="meta text-grey">{c.personLine}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { site } from "@/content/site";
import { ArrowLink } from "../ui/ArrowLink";
import { CheckIcon } from "../ui/Icons";
import { Photo, TutorPlaceholder } from "../ui/Photo";
import { StatCounter } from "../ui/StatCounter";
import { Chip, Eyebrow, TwoToneText } from "../ui/Text";

/**
 * Tutor (DESIGN.md §3.10): the 4:5 photo with an overlapping caption card, then the name,
 * role, bio, credentials, the exam levels he teaches and link; a stats row of three count-up numbers underneath.
 */
export function Tutor() {
  const t = site.tutor;
  return (
    <section id="tutor" aria-label="Your tutor" className="wash wash-tl section-y">
      <div className="container-x">
        <div className="grid items-center gap-16 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-24">
          <div className="relative mx-auto w-full max-w-[460px] pb-8 md:mx-0">
            {site.assets.tutor.placeholder ? (
              <TutorPlaceholder className="aspect-[4/5] w-full rounded-[24px]" />
            ) : (
              <Photo
                src={t.photo.src}
                alt={t.photo.alt}
                width={1200}
                height={1500}
                className="aspect-[4/5] w-full rounded-[24px] object-cover"
              />
            )}
            <figure className="absolute inset-x-5 bottom-0 rounded-[20px] border border-line bg-white p-5 md:inset-x-6">
              <blockquote className="text-[19px] leading-snug font-semibold tracking-[-0.01em] text-ink md:text-[21px]">
                {t.quote.text}
              </blockquote>
              <figcaption className="eyebrow mt-3 text-blue">— {t.name}</figcaption>
            </figure>
          </div>

          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 className="h2 text-ink">
              {t.fullName} <span className="whitespace-nowrap text-blue">({t.name})</span>
            </h2>
            <p className="mt-3 text-grey">{t.role}</p>
            <TwoToneText text={t.bio} className="mt-8 max-w-[560px]" />
            <ul aria-label="Credentials" className="mt-8 max-w-[560px] border-t border-line">
              {t.credentials.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-line py-3.5 text-ink">
                  <CheckIcon size={20} className="mt-0.5 shrink-0 text-blue" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <p className="eyebrow text-grey">{t.levels.label}</p>
              <ul aria-label={t.levels.label} className="mt-4 flex max-w-[560px] flex-wrap gap-2">
                {t.levels.list.map((level) => (
                  <li key={level}>
                    <Chip>{level}</Chip>
                  </li>
                ))}
              </ul>
            </div>
            <ArrowLink href={site.contact.whatsapp} className="mt-10">
              {t.link}
            </ArrowLink>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-24">
          {t.stats.map((stat) => (
            <li key={stat.label} className="py-8 sm:px-8 sm:first:pl-0">
              <StatCounter stat={stat} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

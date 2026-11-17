import { Hero } from "@/components/hero/Hero";
import { FloatingNav } from "@/components/nav/FloatingNav";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { BigType } from "@/components/sections/BigType";
import { ClosingCta, Footer } from "@/components/sections/ClosingCta";
import { Courses } from "@/components/sections/Courses";
import { Faq } from "@/components/sections/Faq";
import { Pricing } from "@/components/sections/Pricing";
import { Problem } from "@/components/sections/Problem";
import { Process } from "@/components/sections/Process";
import { PromoShowcase } from "@/components/sections/PromoShowcase";
import { TrackRecord } from "@/components/sections/TrackRecord";
import { Wins } from "@/components/sections/Wins";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { site } from "@/content/site";
import { reportPlaceholdersAtBuild } from "@/lib/placeholders";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.brand.name,
  description: site.meta.description,
  telephone: "+2348115806175",
  founder: { "@type": "Person", name: site.brand.tutor },
  address: { "@type": "PostalAddress", addressLocality: "Ibadan", addressCountry: "NG" },
  hasCourse: [
    { "@type": "Course", courseCode: "MTH101", name: "Algebra and Trigonometry" },
    { "@type": "Course", courseCode: "MTH102", name: "Calculus and Applications of Calculus" },
  ],
};

export default function Home() {
  reportPlaceholdersAtBuild();
  return (
    <MotionProvider>
      <LenisProvider />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-blue focus:px-5 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <FloatingNav />
      <main id="main">
        <Hero />
        <Problem />
        <Courses />
        <TrackRecord />
        <Wins />
        <BigType />
        <Process />
        <Pricing />
        <PromoShowcase />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
      <FloatingActions />
      <div aria-hidden className="noise-overlay" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </MotionProvider>
  );
}

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { AfterClass } from "@/components/sections/AfterClass";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { PackageBuilder } from "@/components/sections/PackageBuilder";
import { Packages } from "@/components/sections/Packages";
import { PastClasses } from "@/components/sections/PastClasses";
import { PromoShowcase } from "@/components/sections/PromoShowcase";
import { Provocation } from "@/components/sections/Provocation";
import { Reviews } from "@/components/sections/Reviews";
import { Steps } from "@/components/sections/Steps";
import { Tutor } from "@/components/sections/Tutor";
import { WhyRichProff } from "@/components/sections/WhyRichProff";
import { site } from "@/content/site";
import { reportPlaceholdersAtBuild } from "@/lib/placeholders";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.brand.name,
  description: site.meta.description,
  url: site.meta.url,
  telephone: "+2348115806175",
  founder: { "@type": "Person", name: site.brand.tutor },
  address: { "@type": "PostalAddress", addressLocality: site.contact.city, addressCountry: "NG" },
  hasCourse: [site.courses.mth101, site.courses.mth102].map((c) => ({
    "@type": "Course",
    courseCode: c.code,
    name: c.name,
  })),
};

export default function Home() {
  reportPlaceholdersAtBuild();
  return (
    <MotionProvider>
      <LenisProvider />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-blue focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Provocation />
        <Steps />
        <PackageBuilder />
        <AfterClass />
        <WhyRichProff />
        <Reviews />
        <Tutor />
        <PastClasses />
        <Packages />
        <PromoShowcase />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </MotionProvider>
  );
}

import { Header } from "@/components/layout/Header";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Hero } from "@/components/sections/Hero";
import { reportPlaceholdersAtBuild } from "@/lib/placeholders";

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
      </main>
    </MotionProvider>
  );
}

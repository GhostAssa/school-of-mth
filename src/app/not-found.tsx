import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { PillButton } from "@/components/ui/PillButton";
import { ThreeBars } from "@/components/ui/ThreeBars";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found — School of MTH",
  robots: { index: false, follow: false },
};

/** Branded 404: back to the home page, or straight to WhatsApp. */
export default function NotFound() {
  return (
    <main className="wash wash-tr flex min-h-svh flex-col">
      <div className="container-x flex h-[72px] items-center lg:h-20">
        <Link href="/" aria-label="School of MTH, home" className="rounded-md">
          <Logo />
        </Link>
      </div>
      <div className="container-x flex flex-1 flex-col justify-center py-16">
        <p className="eyebrow mb-5 text-blue">Error 404</p>
        <h1 className="h1 max-w-[760px] text-ink">This page doesn’t add up.</h1>
        <p className="mt-6 max-w-[520px] text-grey">
          The link may be old or mistyped. Head back to the home page, or message {site.tutor.name} directly.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <PillButton href="/">Back to home</PillButton>
          <PillButton href={site.contact.whatsapp} variant="outline">
            {site.header.pill}
          </PillButton>
        </div>
      </div>
      <div className="container-x flex justify-end pb-10">
        <ThreeBars size="divider" />
      </div>
    </main>
  );
}

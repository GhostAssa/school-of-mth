import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Poppins } from "next/font/google";
import { site } from "@/content/site";
import { pausedBootScript } from "@/lib/animationsPaused";
import "@/styles/globals.css";

const poppins = Poppins({
  // latin-ext carries the ₦ sign.
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.meta.url),
  title: site.meta.title,
  description: site.meta.description,
  applicationName: site.brand.name,
  authors: [{ name: site.brand.tutor }],
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    siteName: site.brand.name,
    type: "website",
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image", title: site.meta.title, description: site.meta.description },
  icons: {
    icon: [{ url: "/brand/favicon.svg", type: "image/svg+xml" }],
    apple: "/brand/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-paused is set by the boot script before React hydrates.
    <html lang="en" className={`${poppins.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pausedBootScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.stagger-line{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}

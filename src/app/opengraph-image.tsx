import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { naira } from "@/lib/enquiry";

export const alt = site.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontFile = (name: string) => readFile(join(process.cwd(), "src/app/og-fonts", name));

/**
 * OG image (IMAGERY.md §1): white with a pastel wash from the bottom-right, the eyebrow,
 * a staggered two-line headline, the three-bar mark and the Early Bird line.
 */
export default async function OpengraphImage() {
  // Committed font files (OFL, see og-fonts/OFL.txt), so the build needs no font fetch.
  // Poppins has no ₦, so a one-glyph Noto Sans subset (OFL) supplies it.
  const [regular, semibold, nairaFont] = await Promise.all([
    fontFile("Poppins-Regular.ttf"),
    fontFile("Poppins-SemiBold.ttf"),
    fontFile("noto-sans-naira.woff"),
  ]);
  const bars = ["#0A1F5C", "#2F7BFF", "#7FB8FF"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          fontFamily: "Poppins, Noto Sans",
          backgroundColor: "#FFFFFF",
          backgroundImage:
            "radial-gradient(circle at 100% 100%, rgba(127,184,255,0.35) 0%, #EAF2FF 28%, rgba(255,255,255,0) 52%)",
        }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 22, fontWeight: 600, letterSpacing: 3, color: "#1F5FE0" }}
        >
          {/* The crest-R mark (src/components/brand/Mark.tsx). */}
          <svg width="56" height="56" viewBox="0 0 100 100">
            <path d="M50 4 L90 16 V48 C90 72 72 88 50 96 C28 88 10 72 10 48 V16 Z" fill="#0A1F5C" />
            <path
              d="M50 10 L84 20 V48 C84 68 69 82 50 89 C31 82 16 68 16 48 V20 Z"
              fill="none"
              stroke="#7FB8FF"
              strokeWidth="2"
              opacity="0.55"
            />
            <path
              d="M37 71 V31 H51.5 A11.5 11.5 0 0 1 51.5 54 H37"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M50 54 L65 71" fill="none" stroke="#7FB8FF" strokeWidth="9" strokeLinecap="round" />
          </svg>
          SCHOOL OF MTH · RICHPROFF
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 28, color: "#0E0F12", fontWeight: 600 }}>
          <span style={{ fontSize: 104, letterSpacing: -3, lineHeight: 1.05 }}>MTH101 &amp; MTH102</span>
          <span style={{ fontSize: 104, letterSpacing: -3, lineHeight: 1.05, marginLeft: 36 }}>made clear.</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 44 }}>
          <div style={{ display: "flex", gap: 6, alignItems: "flex-end" }}>
            {bars.map((c) => (
              <div key={c} style={{ width: 8, height: 40, borderRadius: 4, background: c }} />
            ))}
          </div>
          <span style={{ fontSize: 30, color: "#5F6675" }}>
            {`Early Bird ${naira(site.pricing.earlyBird.both)} · ends 25 Dec 2026`}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Poppins", data: regular, weight: 400, style: "normal" },
        { name: "Poppins", data: semibold, weight: 600, style: "normal" },
        { name: "Noto Sans", data: nairaFont, weight: 400, style: "normal" },
      ],
    },
  );
}

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontFile = (name: string) => readFile(join(process.cwd(), "src/app/og-fonts", name));

/** IMAGERY.md §1 — ink background, the mark large on the left, course codes and Early Bird on the right. */
export default async function OpengraphImage() {
  // Committed OFL font subsets (latin + latin-ext, which carries ₦), so the build needs no font fetch.
  const [sgLatin, sgExt, jbLatin] = await Promise.all([
    fontFile("space-grotesk-700-latin.woff"),
    fontFile("space-grotesk-700-latin-ext.woff"),
    fontFile("jetbrains-mono-500-latin.woff"),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          fontFamily: "Space Grotesk",
          background: "#05070D",
          backgroundImage:
            "linear-gradient(rgba(47,123,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(47,123,255,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          padding: "0 80px",
          gap: 56,
        }}
      >
        <svg width="250" height="250" viewBox="0 0 100 100">
          <path
            d="M14 58 L30 80 L58 16 L90 16"
            fill="none"
            stroke="#2F7BFF"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#8A94AD" }}>School of MTH</div>
          <div style={{ fontSize: 84, color: "#FFFFFF", fontWeight: 700, letterSpacing: -3, lineHeight: 1, marginTop: 16 }}>
            MTH101 &amp; MTH102
          </div>
          {/* JetBrains Mono has no ₦ glyph, so that one character is set in Space Grotesk. */}
          <div style={{ display: "flex", fontSize: 32, color: "#A9C8FF", marginTop: 32, fontFamily: "JetBrains Mono" }}>
            <span>Early Bird&nbsp;</span>
            <span style={{ fontFamily: "Space Grotesk Ext" }}>₦</span>
            <span>15,000 · ends 25 Dec 2026</span>
          </div>
          <div style={{ fontSize: 26, color: "#8A94AD", marginTop: 14 }}>Taught by RichProff · Classes start 22 Jan 2027</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: sgLatin, weight: 700, style: "normal" },
        // Satori uses one file per family name, so the latin-ext subset gets its own name.
        { name: "Space Grotesk Ext", data: sgExt, weight: 700, style: "normal" },
        { name: "JetBrains Mono", data: jbLatin, weight: 500, style: "normal" },
      ],
    },
  );
}

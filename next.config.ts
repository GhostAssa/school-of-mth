import type { NextConfig } from "next";

// next.config is evaluated again in every build worker. Fix the build time once in the parent
// process (workers inherit process.env), so prerendered HTML and the client bundle agree.
process.env.NEXT_PUBLIC_BUILD_TIME ??= String(Date.now());

const isDev = process.env.NODE_ENV === "development";

const longCache = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

/**
 * Content Security Policy. The site is static and talks to nothing but itself: fonts are
 * self-hosted by next/font, images live in /public, and WhatsApp/tel links are plain
 * navigations (not governed by CSP). Inline scripts are allowed because Next.js hydration
 * and the pause-animations boot script are inline and a static build cannot use nonces.
 * Dev mode additionally needs eval for React Refresh.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Server and client render prices/countdowns from the build time first, so hydration matches.
  env: { NEXT_PUBLIC_BUILD_TIME: process.env.NEXT_PUBLIC_BUILD_TIME },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/photos/:path*", headers: longCache },
      { source: "/brand/:path*", headers: longCache },
      // Internal flyer renderer: never indexed.
      { source: "/promo", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;

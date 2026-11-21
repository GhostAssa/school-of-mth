import type { NextConfig } from "next";

// next.config is evaluated again in every build worker. Fix the build time once in the parent
// process (workers inherit process.env), so prerendered HTML and the client bundle agree.
process.env.NEXT_PUBLIC_BUILD_TIME ??= String(Date.now());

const longCache = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Server and client render prices/countdowns from the build time first, so hydration matches.
  env: { NEXT_PUBLIC_BUILD_TIME: process.env.NEXT_PUBLIC_BUILD_TIME },
  async headers() {
    return [
      { source: "/photos/:path*", headers: longCache },
      { source: "/promo/:path*", headers: longCache },
      { source: "/brand/:path*", headers: longCache },
    ];
  },
};

export default nextConfig;

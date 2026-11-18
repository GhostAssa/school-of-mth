import type { NextConfig } from "next";

const longCache = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Server and client render prices/countdowns from the build time first, so hydration matches.
  env: { NEXT_PUBLIC_BUILD_TIME: String(Date.now()) },
  async headers() {
    return [
      { source: "/photos/:path*", headers: longCache },
      { source: "/promo/:path*", headers: longCache },
      { source: "/brand/:path*", headers: longCache },
    ];
  },
};

export default nextConfig;

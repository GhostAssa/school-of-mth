import type { NextConfig } from "next";

const longCache = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/portrait/:path*", headers: longCache },
      { source: "/promo/:path*", headers: longCache },
      { source: "/results/:path*", headers: longCache },
    ];
  },
};

export default nextConfig;

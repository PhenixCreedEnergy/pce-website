import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
    formats: ["image/webp"],
    qualities: [75, 85, 95, 100],
    minimumCacheTTL: 60,
  },
  experimental: {},
};

export default nextConfig;

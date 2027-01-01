import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
    formats: ["image/webp"],
    qualities: [75, 85, 95, 100],
    minimumCacheTTL: 60,
  },
  experimental: {},
  // Old links to the retired page land on the project gallery
  async redirects() {
    return [{ source: "/investors", destination: "/projects", permanent: true }];
  },
};

export default nextConfig;

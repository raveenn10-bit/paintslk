import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "paints.lk" }],
  },
  poweredByHeader: false,
};

export default nextConfig;

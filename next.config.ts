import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  swcMinify: false, // Bypass SWC binary bugs
  typescript: {
    ignoreBuildErrors: true, // Prevent SWC TS worker crash
  },
  eslint: {
    ignoreDuringBuilds: true,
  }
};

export default nextConfig;

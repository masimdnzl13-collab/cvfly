import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  serverExternalPackages: ["pdf-parse"],
  turbopack: {
    root: "C:/Users/Mustafa Asım Denizli/cvfly",
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/registration", destination: "/registration-template.html" }];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;

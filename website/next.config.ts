import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/fitora-home.html", destination: "/", permanent: false }];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/fitora-home.html" },
      { source: "/registration", destination: "/registration-template.html" },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;

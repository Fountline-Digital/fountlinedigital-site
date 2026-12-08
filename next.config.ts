import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old package page (replaced by the Services section and /templates)
      { source: "/web-app", destination: "/#services", permanent: true },
    ];
  },
};

export default nextConfig;

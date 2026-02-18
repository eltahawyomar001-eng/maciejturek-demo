import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "maciejturek.com",
        pathname: "/assets/images/**",
      },
    ],
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.genius.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.rapgenius.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "assets.genius.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "developers.kakao.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

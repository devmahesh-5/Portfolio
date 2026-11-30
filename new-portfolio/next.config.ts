import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // This project lives beside other packages with their own lockfiles.
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;

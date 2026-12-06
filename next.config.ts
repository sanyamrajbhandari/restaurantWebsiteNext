import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow external food images from TheMealDB
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.themealdb.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

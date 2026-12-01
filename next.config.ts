import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // InfinityFree serves static files only → `next build` emits out/
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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

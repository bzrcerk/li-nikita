import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // InfinityFree serves static files only → `next build` emits out/
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // two root layouts ((root) and [lang]) → one global 404 page
  experimental: { globalNotFound: true },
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

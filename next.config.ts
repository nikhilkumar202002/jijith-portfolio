import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },

  // Static export for Apache hosting: `next build` writes the site to `out/`.
  // Cache Components and Partial Prefetching are not supported with static
  // exports yet, so they stay disabled while `output: "export"` is set.
  output: "export",

  // Emit `/about/index.html` instead of `/about.html` so Apache serves
  // folder URLs without extra rewrite rules.
  trailingSlash: true,

  // The default image optimizer needs a Node.js server; serve images as-is.
  images: {
    unoptimized: true,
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

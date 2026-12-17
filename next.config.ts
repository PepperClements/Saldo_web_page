import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow Next.js development resources through this AI Studio preview proxy.
  allowedDevOrigins: ["ais-dev-mzlp5eoe3v6tf2xjxmce5i-599889350515.us-west1.run.app"],
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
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

import path from "node:path";
import type { NextConfig } from "next";

// The canonical demo data lives in ../data (shared with the Python tools), so the
// repo root is the Turbopack / tracing root. Cloud Run builds from the repo root.
const repoRoot = path.join(__dirname, "..");

const nextConfig: NextConfig = {
  // Cloud Run: ship only the traced runtime files (.next/standalone/web/server.js)
  output: "standalone",
  outputFileTracingRoot: repoRoot,
  cacheComponents: true,
  // Free-licence product and page photos (data/photos.json)
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
  partialPrefetching: true,
  turbopack: {
    root: repoRoot,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

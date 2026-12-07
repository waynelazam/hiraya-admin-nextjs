import type { NextConfig } from "next";

/**
 * Static export: `next build` writes plain HTML/JS/CSS to /out, so the template runs on any static host.
 * All pages are client-rendered (mock data lives in the browser). Remove `output: "export"`
 * when you add server features like API routes or server actions.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Serve from a subfolder, e.g. NEXT_BASE_PATH=/admin npm run build
  basePath: process.env.NEXT_BASE_PATH || "",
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

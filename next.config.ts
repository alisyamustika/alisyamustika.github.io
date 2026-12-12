import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes the site to ./out, which the
  // GitHub Pages workflow (.github/workflows/nextjs.yml) uploads.
  output: "export",
  // Image optimization needs a server, so it is disabled for static export.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

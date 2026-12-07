import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  turbopack: {
    // A package-lock.json exists in the home directory; pin the root to this project.
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Static export for GitHub Pages: `next build` writes the whole site to ./out.
  output: "export",
  // Every page becomes <route>/index.html, which GitHub Pages serves at <route>/.
  trailingSlash: true,
  images: {
    // No image server on a static host; images are pre-optimized WebP (npm run assets).
    unoptimized: true,
    qualities: [75, 90],
  },
  // `next dev` does not serve public/index.html at "/", so mirror its default (English)
  // redirect locally. Redirects are unsupported by `output: "export"`, so dev only: the
  // deployed site relies on public/index.html, which also picks Arabic for Arabic browsers.
  ...(process.env.NODE_ENV === "development" && {
    async redirects() {
      return [{ source: "/", destination: "/en/", permanent: false }];
    },
  }),
  experimental: {
    // Real 404 status for any unmatched URL (the root layout sits under the [locale] segment).
    globalNotFound: true,
  },
};

export default withNextIntl(nextConfig);

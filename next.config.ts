import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The salon demos in public/demo are plain files, built from demos/.
  async rewrites() {
    return [
      { source: "/demo/:id(navelle|zaribelle|ivorelle)", destination: "/demo/:id/index.html" },
      { source: "/demo/navelle/:page(services|packages|gallery|about|reviews|contact|book|privacy|terms)", destination: "/demo/navelle/:page.html" },
      { source: "/demo/ivorelle/:page(about|services|gallery|contact|booking)", destination: "/demo/ivorelle/index.html" },
    ];
  },
  async headers() {
    const forever = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/demo/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/demo/navelle/_next/static/:path*", headers: forever },
      { source: "/demo/:id(zaribelle|ivorelle)/assets/:path*", headers: forever },
    ];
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

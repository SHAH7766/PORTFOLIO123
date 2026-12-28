import type { NextConfig } from "next";

// Built as plain files and served from the portfolio at /demo/navelle.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/demo/navelle",
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true },
};

export default nextConfig;

import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_STATIC_EXPORT === "1";
const basePath = process.env.NEXT_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // GitHub Pages serves static files only. The default build stays a normal
  // Next.js server build; the Pages workflow sets NEXT_STATIC_EXPORT=1.
  ...(isStaticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
        distDir: process.env.NEXT_DIST_DIR ?? ".next-export",
      }
    : {}),
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;

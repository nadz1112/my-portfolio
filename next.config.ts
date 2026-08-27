import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for Cloudflare Pages static deployment
  output: "export",
  // Disable Next.js Image Optimization (not supported in static export)
  images: {
    unoptimized: true,
  },
  // Trailing slash for better Cloudflare Pages compatibility
  trailingSlash: true,
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  images: {
    // WebP only: AVIF is smaller but takes far longer to make, so first visitors sat looking at blurred previews.
    formats: ["image/webp"],
    // Photos keep their file name for good (a new version gets a new name), so cache them for a month.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    qualities: [75, 85],
  },
};

export default nextConfig;

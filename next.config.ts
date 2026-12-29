import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Poche varianti: tiene basso il numero di trasformazioni sul piano gratuito di Vercel.
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560],
    imageSizes: [384],
    formats: ["image/avif", "image/webp"],
    qualities: [60],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoid leaking framework details and shave a few bytes off every response
  poweredByHeader: false,

  // /portfolio was never built; old links/bookmarks now land on the home page's
  // portfolio section instead of a 404.
  async redirects() {
    return [{ source: "/portfolio", destination: "/#portfolio", permanent: true }];
  },

  images: {
    // Serve modern formats first — AVIF is far smaller than JPEG at equal quality
    formats: ["image/avif", "image/webp"],
    // Next 16 requires an explicit allowlist when a custom `quality` is used
    qualities: [60, 70, 75],
    // Remote portfolio/blog imagery
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    // Optimized variants are immutable — cache them for 31 days at the edge
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;

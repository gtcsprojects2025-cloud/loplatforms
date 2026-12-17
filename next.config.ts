import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoid leaking framework details and shave a few bytes off every response
  poweredByHeader: false,

  async redirects() {
    return [
      // /portfolio was never built; old links/bookmarks now land on the home
      // page's portfolio section instead of a 404.
      { source: "/portfolio", destination: "/#portfolio", permanent: true },

      // These two service pages used to live at misspelled URLs
      // ("developement"). The folders were renamed; these permanent (308)
      // redirects keep every old link, bookmark and Google ranking working.
      { source: "/web_app_developement", destination: "/web_app_development", permanent: true },
      { source: "/mobile_app_developement", destination: "/mobile_app_development", permanent: true },
    ];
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

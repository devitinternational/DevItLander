/** @type {import('next').NextConfig} */

// Baseline security headers applied to every route. These are safe defaults
// that don't depend on the page's content. A full Content-Security-Policy is
// intentionally omitted here because the site uses inline styles, Google Fonts,
// and an external Cloudinary font — add one deliberately once those sources are
// enumerated.
const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig = {
  reactStrictMode: true,
  images: {
    // Serve modern formats; AVIF first, WebP fallback. Both are far smaller
    // than the source JPEG/PNG assets.
    formats: ["image/avif", "image/webp"],
    // Cache optimized images for 31 days so they aren't re-generated on every
    // request after the first hit.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;

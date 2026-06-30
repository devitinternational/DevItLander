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
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "devitinternational.com" }],
        destination: "https://www.devitinternational.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    // AVIF first (≈30% smaller than WebP), WebP fallback. next/image picks per
    // Accept header; legacy browsers still get the original format.
    formats: ["image/avif", "image/webp"],
    // Optimized variants are content-hashed and immutable — cache hard.
    minimumCacheTTL: 31536000,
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

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  // Articles merged into stronger pages (Phase 2 content consolidation).
  // Keep in sync with RETIRED_BLOG_SLUGS in lib/blogData.ts.
  async redirects() {
    return [
      {
        source: "/blog/iptv-subscription-plans-monthly-vs-annual",
        destination: "/pricing",
        statusCode: 301,
      },
      {
        source: "/blog/understanding-iptv-device-compatibility",
        destination: "/devices",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            // Ignored by browsers over plain HTTP (e.g. localhost); applies once
            // served over HTTPS. No includeSubDomains/preload until every
            // subdomain is confirmed to serve HTTPS.
            key: "Strict-Transport-Security",
            value: "max-age=31536000",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const securityHeaders = [
  // Browser must trust the declared Content-Type and not guess it (prevents MIME sniffing)
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Page cannot be embedded in an iframe (protects against clickjacking)
  { key: "X-Frame-Options", value: "DENY" },
  // Send the full URL only to the same origin, only the origin to other sites
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;

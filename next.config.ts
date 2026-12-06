import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["172.20.10.4", "localhost", "127.0.0.1"],
  // Vercel's serverless runtime cannot bundle @vercel/blob's native bits.
  serverExternalPackages: ["@vercel/blob"],
  images: {
    // Cap the srcset ceiling so retina screens never request w=3840.
    deviceSizes: [640, 750, 828, 1080, 1280, 1920, 2560],
    qualities: [75, 82],
    remotePatterns: [
      { protocol: "https", hostname: "**.public.blob.vercel-storage.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  experimental: {
    serverActions: {
      // Uploads are compressed on the server, so the request body has to
      // survive the original file size.
      bodySizeLimit: "150mb",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

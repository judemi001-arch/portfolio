import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["172.20.10.4", "localhost", "127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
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

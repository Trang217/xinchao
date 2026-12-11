import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images:{
    remotePatterns: [
      {
        protocol: "https",
        hostname: "food-app-jenny.s3.eu-north-1.amazonaws.com",
        pathname: "/**",
      },
    ]
  }
};

export default nextConfig;

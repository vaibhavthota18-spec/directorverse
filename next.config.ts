import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/directorverse',
  assetPrefix: '/directorverse/',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

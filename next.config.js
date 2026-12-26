/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    // Serve resized, modern-format (AVIF/WebP) images through next/image.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
  },
};

module.exports = nextConfig;

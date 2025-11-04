import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // distDir: 'build',
  productionBrowserSourceMaps: true,
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd2vwvwqb5i5vtf.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'orlando.tablacuisine.com'
      },
      {
        protocol: 'https',
        hostname: 'www.facebook.com'
      },
      {
        protocol: 'https',
        hostname: 'api.tablacuisine.com'
      },
      {
        protocol: 'https',
        hostname: 'tabla-cuisine.s3.us-east-2.amazonaws.com'
      }
    ],
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
      {
        source: "/ingest/decide",
        destination: "https://us.i.posthog.com/decide",
      },
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap',
      },
    ];
  },
  skipTrailingSlashRedirect: true,
};

export default nextConfig;

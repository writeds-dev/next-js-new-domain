import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: [
      '@mui/material',
      '@mui/icons-material',
      '@mui/x-date-pickers',
      'lucide-react',
      'react-icons',
      'lodash',
      'date-fns',
      'dayjs',
      "swiper"
    ],
  },
  productionBrowserSourceMaps: false, 

  images: {
    unoptimized: false, 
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

  async redirects() {
    return [
      {
        source: '/locations/full-service-catering-miami',
        destination: '/locations/catering-services-miami',
        permanent: true,
      },
      {
        source: '/locations/full-service-catering-orlando',
        destination: '/locations/catering-services-orlando',
        permanent: true,
      },
      {
        source: '/locations/full-service-catering-jacksonville',
        destination: '/locations/catering-services-jacksonville',
        permanent: true,
      },
    ];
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
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
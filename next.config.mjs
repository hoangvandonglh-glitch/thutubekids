import { legacyRedirects } from './src/data/legacyRedirects.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/vi/**',
      },
    ],
  },
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'iztools.ir' },
      { protocol: 'https', hostname: 'secure.gravatar.com' },
      { protocol: 'https', hostname: 'www.aparat.com' },
      { protocol: 'https', hostname: 'static.cdn.asset.aparat.com' },
      { protocol: 'https', hostname: 'aparat.com' }
    ]
  }
};

export default nextConfig;

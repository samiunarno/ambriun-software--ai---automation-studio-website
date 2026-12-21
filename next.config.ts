import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  async headers() {
    return [
      { source: '/work/:slug+', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
      { source: '/:path*', headers: [
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
      ] },
    ];
  },
  async redirects() {
    return [{ source: '/work/:slug+', destination: '/work', permanent: true }];
  },
};
export default nextConfig;

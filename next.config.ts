import { published } from './content/insights';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  experimental: { inlineCss: true },
  devIndicators: false,
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  async redirects() {
    return published.flatMap(({slug, aliasSlugs}) => aliasSlugs.map(alias => ({
      source: '/insights/' + alias,
      destination: '/insights/' + slug,
      permanent: true,
    })));
  },
  async headers() {
    return [
      { source: '/:path*', headers: [
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
      ] },
    ];
  },
};
export default nextConfig;

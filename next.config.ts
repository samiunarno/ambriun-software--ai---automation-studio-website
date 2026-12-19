import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{protocol:'https', hostname:'picsum.photos', port:'', pathname:'/**'}],
  },
  devIndicators: false,
  experimental: { inlineCss: true },
  outputFileTracingRoot: process.cwd(),
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, { dev, isServer }) => {
    // Stable identifiers for Next's shared server externals across dev page recompiles.
    if (dev && isServer) config.optimization.moduleIds = 'deterministic';
    config.module.rules.push({ test: /\.glsl$/, type: 'asset/source' });
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = { ignored: /.*/ };
    }
    return config;
  },
};

export default nextConfig;

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@app/core', '@app/ui'],
};

export default nextConfig;

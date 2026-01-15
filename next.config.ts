import type { NextConfig } from 'next'
import { execSync } from 'node:child_process'

const nextConfig: NextConfig = {
  output: 'standalone',
  experimental: {
    authInterrupts: true,
    optimizePackageImports: [],
  },
  env: {
    NEXT_PUBLIC_BUILD_TIME: new Date(Date.now() + 8 * 60 * 60 * 1e3).toISOString(),
    NEXT_PUBLIC_APP_VERSION: process.env.npm_package_version || 'dev',
    NEXT_PUBLIC_GIT_COMMIT: execSync('git rev-parse HEAD').toString(),
    NEXT_PUBLIC_GIT_COMMIT_SHORT: execSync('git rev-parse --short HEAD').toString(),
  },
  images: {
    remotePatterns: [
      {
        hostname: 'lh3.googleusercontent.com',
      },
      {
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
}

export default nextConfig

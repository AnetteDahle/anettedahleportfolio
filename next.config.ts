import type { NextConfig } from 'next'

type RemotePattern = { protocol: 'http' | 'https'; hostname: string; port?: string; pathname: string }

// Allow next/image (served through Netlify Image CDN) to optimise media from
// the self-hosted Strapi instance and, optionally, a separate media bucket/CDN
// (e.g. when Strapi uses an S3 or Cloudinary upload provider).
function toPattern(raw?: string): RemotePattern | null {
  if (!raw) return null
  try {
    const u = new URL(raw)
    return {
      protocol: u.protocol.replace(':', '') as 'http' | 'https',
      hostname: u.hostname,
      ...(u.port ? { port: u.port } : {}),
      pathname: '/**',
    }
  } catch {
    return null
  }
}

const remotePatterns = [process.env.STRAPI_URL, process.env.STRAPI_MEDIA_URL]
  .map(toPattern)
  .filter((p): p is RemotePattern => p !== null)

const nextConfig: NextConfig = {
  images: {
    remotePatterns,
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 85],
  },
}

export default nextConfig

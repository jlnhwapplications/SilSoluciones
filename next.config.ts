import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // React strict mode — catches potential issues early
  reactStrictMode: true,

  // Image optimization — domínios remotos si se agregan en el futuro
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // Agregar dominios de imágenes externas cuando sean necesarios
      // { protocol: 'https', hostname: 'example.com' }
    ],
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
          },
        ],
      },
    ]
  },

  // Redirects — www → non-www (configura en Vercel también)
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.silsolucionesindustriales.com' }],
        destination: 'https://silsolucionesindustriales.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig

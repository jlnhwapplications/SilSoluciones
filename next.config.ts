import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // React strict mode — catches potential issues early
  reactStrictMode: true,

  // Image optimization — domínios remotos si se agregan en el futuro
  images: {
    formats: ['image/avif', 'image/webp'],
    // Next 16 only allows [75] by default — 90 is used by the founder photo in About.tsx
    qualities: [75, 90],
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
      {
        source: '/llms.txt',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
      },
    ]
  },

  // Redirects — www → non-www + slugs del sitio WordPress anterior.
  // /wp-content/* NO se redirige a propósito: debe devolver 404.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.silsolucionesindustriales.com' }],
        destination: 'https://silsolucionesindustriales.com/:path*',
        permanent: true,
      },
      { source: '/about', destination: '/acerca-de', permanent: true },
      { source: '/about/', destination: '/acerca-de', permanent: true },
      { source: '/services', destination: '/servicios', permanent: true },
      { source: '/services/', destination: '/servicios', permanent: true },
      { source: '/contact', destination: '/contacto', permanent: true },
      { source: '/contact/', destination: '/contacto', permanent: true },
      { source: '/wp-admin/:path*', destination: '/', permanent: true },
      { source: '/wp-login.php', destination: '/', permanent: true },
      { source: '/feed', destination: '/blog', permanent: true },
      { source: '/feed/', destination: '/blog', permanent: true },
      // Slugs de servicios renombrados (dic. 2026)
      { source: '/servicios/gestion-inventarios', destination: '/servicios/control-stock', permanent: true },
      { source: '/servicios/logistica-interna', destination: '/servicios/diseno-depositos', permanent: true },
      { source: '/servicios/kpis-tableros', destination: '/servicios/kpi-indicadores', permanent: true },
      { source: '/servicios/mejora-procesos', destination: '/servicios/estructuras-procesos', permanent: true },
      { source: '/servicios/metodologia-5s', destination: '/servicios/implementacion-5s', permanent: true },
      { source: '/servicios/capacitacion', destination: '/servicios', permanent: true },
    ]
  },
}

export default nextConfig

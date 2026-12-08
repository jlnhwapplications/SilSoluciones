import type { Metadata } from 'next'
import { Sora, Inter, Fraunces, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { services } from '@/src/lib/services-data'

const sora = Sora({
  variable: '--font-sora-var',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const inter = Inter({
  variable: '--font-inter-var',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600'],
})

const fraunces = Fraunces({
  variable: '--font-fraunces-var',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-var',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://silsolucionesindustriales.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SIL — Soluciones Industriales y Logísticas | San Nicolás, Buenos Aires',
    template: '%s | SIL Soluciones Industriales',
  },
  description:
    'Consultoría industrial y logística en San Nicolás de los Arroyos. Optimizamos inventarios, flujos internos, 5S, KPIs y procesos para que tu empresa produzca más con menos.',
  keywords: [
    'consultoría industrial',
    'gestión de inventarios',
    'logística interna',
    'metodología 5S',
    'lean manufacturing',
    'KPIs operativos',
    'mejora de procesos',
    'patentamiento de modelos de utilidad',
    'San Nicolás de los Arroyos',
    'Rosario',
    'Buenos Aires',
    'Argentina',
  ],
  authors: [{ name: 'Martín González Ragolía' }],
  creator: 'SIL Soluciones Industriales y Logísticas',
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    siteName: 'SIL Soluciones Industriales y Logísticas',
    title: 'SIL — Consultoría Industrial y Logística | San Nicolás, Buenos Aires',
    description:
      'Optimizamos inventarios, flujos internos, 5S, KPIs y procesos. Más de 10 años ayudando a empresas industriales en Buenos Aires.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SIL Soluciones Industriales y Logísticas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SIL — Consultoría Industrial y Logística',
    description:
      'Optimizamos inventarios, flujos internos, 5S, KPIs y procesos en empresas industriales de Buenos Aires.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: SITE_URL,
  },
}

// Primary location: San Nicolás. Its NAP must stay identical to Footer and /contacto.
const primaryLocation = {
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#organization`,
  name: 'SIL — Soluciones Industriales y Logísticas',
  description:
    'Consultoría industrial y logística especializada en control de stock, diseño de depósitos, KPI, procesos operativos, planificación logística, 5S y patentamiento de modelos de utilidad.',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: '+5493364688954',
  email: 'contacto@silsolucionesindustriales.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Balcarce 290',
    addressLocality: 'San Nicolás de los Arroyos',
    addressRegion: 'Buenos Aires',
    addressCountry: 'AR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -33.3356,
    longitude: -60.2228,
  },
  areaServed: [
    { '@type': 'State', name: 'Buenos Aires' },
    { '@type': 'State', name: 'Santa Fe' },
    { '@type': 'Country', name: 'Argentina' },
  ],
  founder: {
    '@type': 'Person',
    name: 'Martín González Ragolía',
    jobTitle: 'Ingeniero Industrial',
  },
  sameAs: ['https://www.instagram.com/sil.solucionesindustriales'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios de Consultoría Industrial',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.title,
        url: `${SITE_URL}/servicios/${s.slug}`,
      },
    })),
  },
  department: { '@id': `${SITE_URL}/#rosario` },
}

// Second base. No postal code, phone or coordinates were confirmed, so they are omitted.
const rosarioLocation = {
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#rosario`,
  name: 'SIL — Soluciones Industriales y Logísticas (Rosario)',
  url: SITE_URL,
  email: 'contacto@silsolucionesindustriales.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'San Martín 1150',
    addressLocality: 'Rosario',
    addressRegion: 'Santa Fe',
    addressCountry: 'AR',
  },
  parentOrganization: { '@id': `${SITE_URL}/#organization` },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [primaryLocation, rosarioLocation],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${sora.variable} ${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}

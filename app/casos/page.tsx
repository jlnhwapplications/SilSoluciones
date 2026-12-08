import type { Metadata } from 'next'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'
import ClientLogos from '@/src/components/sections/ClientLogos'
import CTABand from '@/src/components/sections/CTABand'
import CaseStudyCard from '@/src/components/sections/CaseStudyCard'
import { cases } from '@/src/lib/cases-data'

const SITE_URL = 'https://silsolucionesindustriales.com'

const DESCRIPTION =
  'Consultoría logística desde San Nicolás para el corredor industrial bonaerense: +80% de capacidad en Pontec, inventario confiable del 56% al 99% en Pronto.'

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Casos', item: `${SITE_URL}/casos` },
  ],
}

export const metadata: Metadata = {
  title: 'Casos de éxito en logística y depósitos',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/casos` },
  openGraph: {
    title: 'Casos de éxito en logística y depósitos | SIL — Soluciones Industriales y Logísticas',
    description: DESCRIPTION,
    url: `${SITE_URL}/casos`,
  },
}

export default function CasosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section
          style={{
            background: 'linear-gradient(180deg,#0F2129 0%,#172B36 100%)',
            color: '#fff',
            paddingTop: 'clamp(100px,14vw,160px)',
            paddingBottom: 'clamp(64px,8vw,96px)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 80% 50%,rgba(255,200,1,0.08),transparent 55%)',
              pointerEvents: 'none',
            }}
          />
          <div className="container-sil" style={{ position: 'relative', maxWidth: '720px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontFamily: 'var(--font-jetbrains)',
                fontSize: '11px',
                color: 'var(--yellow)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}
            >
              <span style={{ width: '24px', height: '1px', background: 'var(--yellow)', flexShrink: 0 }} aria-hidden="true" />
              Casos
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(2rem,4.5vw,3.25rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.03em',
                marginBottom: '20px',
                textShadow: '0 1px 4px rgba(0,0,0,0.45), 0 0 16px rgba(0,0,0,0.20)',
              }}
            >
              Resultados medidos{' '}
              <em
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: 'var(--yellow)',
                }}
              >
                en planta.
              </em>
            </h1>
            <p style={{ fontSize: 'clamp(15px,1.2vw,17px)', color: 'rgba(255,255,255,0.7)', lineHeight: 1.65, maxWidth: '540px' }}>
              Cada proyecto empieza en el depósito y termina con un indicador que se mueve. Estos son
              cuatro de ellos.
            </p>
          </div>
        </section>

        <ClientLogos />

        {/* Case studies */}
        <section
          aria-labelledby="casos-lista-title"
          style={{ background: 'var(--light)', paddingBlock: 'clamp(64px,8vw,96px)' }}
        >
          <div className="container-sil">
            <h2 id="casos-lista-title" className="sr-only">
              Casos de clientes
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(24px,4vw,40px)' }}>
              {cases.map((c) => (
                <CaseStudyCard key={c.id} study={c} />
              ))}
            </div>
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}

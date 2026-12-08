import type { Metadata } from 'next'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'
import ClientLogos from '@/src/components/sections/ClientLogos'
import CTABand from '@/src/components/sections/CTABand'

export const metadata: Metadata = {
  title: 'Casos de éxito en logística y operaciones | SIL',
  description:
    'Empresas que confían en SIL para ordenar su stock, su logística y sus procesos operativos. Casos de implementación en PyMEs argentinas.',
  alternates: { canonical: 'https://silsolucionesindustriales.com/casos' },
  openGraph: {
    title: 'Casos | SIL — Soluciones Industriales y Logísticas',
    description: 'Empresas que confían en SIL para ordenar su operación.',
    url: 'https://silsolucionesindustriales.com/casos',
  },
}

export default function CasosPage() {
  return (
    <>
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
              Cada proyecto empieza en el depósito y termina con un indicador que se mueve. Pronto vas a
              poder leer cómo lo hicimos en cada empresa.
            </p>
          </div>
        </section>

        <ClientLogos />

        {/* Placeholder for case studies */}
        <section style={{ background: 'var(--light)', paddingBlock: 'clamp(64px,8vw,96px)' }}>
          <div className="container-sil" style={{ maxWidth: '640px', textAlign: 'center' }}>
            <span
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-jetbrains)',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#102028',
                background: 'var(--yellow)',
                borderRadius: '999px',
                padding: '4px 12px',
                marginBottom: '20px',
              }}
            >
              Próximamente
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.5rem,2.8vw,2rem)',
                color: 'var(--dark)',
                letterSpacing: '-0.025em',
                marginBottom: '12px',
              }}
            >
              Estamos documentando nuestros casos
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--ink-soft)', lineHeight: 1.65 }}>
              Mientras tanto, contanos cómo está tu operación y te mostramos cómo trabajamos con
              empresas parecidas a la tuya.
            </p>
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}

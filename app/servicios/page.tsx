import type { Metadata } from 'next'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'
import { services } from '@/src/lib/services-data'

export const metadata: Metadata = {
  title: 'Servicios de Consultoría Logística e Industrial | SIL',
  description: 'Gestión de inventarios, logística interna, metodología 5S, KPIs, mejora de procesos y capacitación in-company para PyMEs argentinas.',
  alternates: { canonical: 'https://silsolucionesindustriales.com/servicios' },
  openGraph: {
    title: 'Servicios | SIL — Soluciones Industriales y Logísticas',
    description: 'Seis servicios especializados para optimizar tu operación industrial.',
    url: 'https://silsolucionesindustriales.com/servicios',
  },
}

export default function ServiciosPage() {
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
              06 servicios especializados
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(2rem,4.5vw,3.25rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.03em',
                marginBottom: '20px',
              }}
            >
              Lo que hacemos,{' '}
              <em
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: 'var(--yellow)',
                }}
              >
                bien.
              </em>
            </h1>
            <p style={{ fontSize: 'clamp(15px,1.2vw,17px)', color: 'rgba(255,255,255,0.7)', lineHeight: 1.65, maxWidth: '540px' }}>
              Cada servicio está diseñado para resolver un problema concreto de tu operación, con metodología probada y acompañamiento hasta ver resultados.
            </p>
          </div>
        </section>

        {/* Services list */}
        <section style={{ background: '#fff', paddingBlock: 'clamp(64px,8vw,96px)' }}>
          <div className="container-sil">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {services.map((service, i) => (
                <a
                  key={service.slug}
                  href={`/servicios/${service.slug}`}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '80px 1fr auto',
                    alignItems: 'center',
                    gap: '24px',
                    padding: '28px 24px',
                    borderRadius: '16px',
                    border: '1px solid transparent',
                    textDecoration: 'none',
                    transition: 'all 0.25s var(--ease)',
                    borderBottom: i < services.length - 1 ? '1px solid var(--line)' : 'none',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.background = 'var(--light)'
                    el.style.borderColor = 'var(--line)'
                    el.style.borderBottom = '1px solid var(--line)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.background = 'transparent'
                    el.style.borderColor = 'transparent'
                    el.style.borderBottom = i < services.length - 1 ? '1px solid var(--line)' : 'none'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-jetbrains)',
                      fontWeight: 400,
                      fontSize: '28px',
                      color: 'var(--petrol)',
                      opacity: 0.3,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {service.number}
                  </span>
                  <div>
                    <p
                      style={{
                        fontFamily: 'var(--font-jetbrains)',
                        fontSize: '11px',
                        color: 'var(--petrol)',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '6px',
                      }}
                    >
                      {service.eyebrow}
                    </p>
                    <h2
                      style={{
                        fontFamily: 'var(--font-sora)',
                        fontWeight: 700,
                        fontSize: 'clamp(1rem,1.6vw,1.25rem)',
                        color: 'var(--dark)',
                        letterSpacing: '-0.015em',
                        marginBottom: '6px',
                      }}
                    >
                      {service.title}
                    </h2>
                    <p style={{ fontSize: '14px', color: 'var(--ink-soft)', lineHeight: 1.5, maxWidth: '560px' }}>
                      {service.description}
                    </p>
                  </div>
                  <div
                    style={{
                      flexShrink: 0,
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      border: '1.5px solid var(--line)',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--petrol)" strokeWidth="2" strokeLinecap="round">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            background: 'var(--light)',
            borderTop: '1px solid var(--line)',
            paddingBlock: 'clamp(48px,6vw,72px)',
            textAlign: 'center',
          }}
        >
          <div className="container-sil" style={{ maxWidth: '600px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.5rem,2.8vw,2rem)',
                color: 'var(--dark)',
                letterSpacing: '-0.025em',
                marginBottom: '16px',
              }}
            >
              ¿No sabés por dónde empezar?
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--ink-soft)', lineHeight: 1.65, marginBottom: '28px' }}>
              Hacemos un diagnóstico inicial sin costo para identificar qué servicio genera más impacto en tu operación.
            </p>
            <a href="/contacto" className="btn btn-primary">
              Solicitar diagnóstico gratuito
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}

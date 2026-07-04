import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'
import { services, getServiceBySlug } from '@/src/lib/services-data'

const WA_BASE = 'https://wa.me/543364688954?text='

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}
  return {
    title: `${service.title} para PyMEs | SIL — Soluciones Industriales y Logísticas`,
    description: service.description,
    alternates: { canonical: `https://silsolucionesindustriales.com/servicios/${slug}` },
    openGraph: {
      title: `${service.title} | SIL`,
      description: service.description,
      url: `https://silsolucionesindustriales.com/servicios/${slug}`,
    },
  }
}

export default async function ServicePage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const waText = encodeURIComponent(
    `Hola, me interesa el servicio de ${service.title}. ¿Podemos agendar una consulta?`
  )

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
              background: 'radial-gradient(ellipse at 70% 40%,rgba(255,200,1,0.08),transparent 55%)',
              pointerEvents: 'none',
            }}
          />
          <div className="container-sil" style={{ position: 'relative', maxWidth: '800px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontFamily: 'var(--font-jetbrains)',
                fontSize: '11px',
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: '24px',
              }}
            >
              <a
                href="/servicios"
                style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}
                aria-label="Volver a servicios"
              >
                Servicios
              </a>
              <span aria-hidden="true">/</span>
              <span style={{ color: 'var(--yellow)' }}>{service.eyebrow}</span>
            </div>

            <p
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(2rem,4.5vw,3.25rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.03em',
                marginBottom: '24px',
              }}
            >
              {service.title}
            </p>

            <p
              style={{
                fontSize: 'clamp(15px,1.2vw,18px)',
                color: 'rgba(255,255,255,0.72)',
                lineHeight: 1.65,
                maxWidth: '620px',
                marginBottom: '36px',
              }}
            >
              {service.lead}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href="/contacto"
                className="btn btn-primary"
              >
                Agendar diagnóstico gratuito
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href={WA_BASE + waText}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4a7.94 7.94 0 0 0-6.88 11.9L4 20l4.22-1.1a7.94 7.94 0 0 0 3.82.98h.01a7.94 7.94 0 0 0 7.94-7.94 7.9 7.9 0 0 0-2.39-5.62zm-5.55 12.21h-.01a6.59 6.59 0 0 1-3.36-.92l-.24-.14-2.5.66.67-2.44-.16-.25a6.6 6.6 0 1 1 5.6 3.09zm3.62-4.94c-.2-.1-1.17-.58-1.35-.64-.18-.07-.31-.1-.45.1s-.51.64-.63.77c-.11.13-.23.15-.43.05s-.84-.31-1.59-.99c-.59-.52-.98-1.17-1.1-1.37-.11-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.11.13-.2.2-.33.07-.13.03-.25-.02-.35-.05-.1-.45-1.08-.62-1.48-.16-.39-.33-.34-.45-.34-.11 0-.25-.02-.38-.02s-.35.05-.53.25c-.18.2-.7.68-.7 1.66s.71 1.93.81 2.06c.1.13 1.41 2.15 3.41 3.01.48.21.85.33 1.14.42.48.15.91.13 1.26.08.38-.06 1.17-.48 1.34-.94.17-.46.17-.86.12-.94-.05-.08-.18-.13-.38-.23z" />
                </svg>
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Bullets */}
        <section
          style={{
            background: '#fff',
            paddingBlock: 'clamp(64px,8vw,96px)',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div
            className="container-sil"
            style={{
              display: 'grid',
              gap: '48px',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,480px),1fr))',
              alignItems: 'start',
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 700,
                  fontSize: 'clamp(1.5rem,2.8vw,2rem)',
                  color: 'var(--dark)',
                  letterSpacing: '-0.02em',
                  marginBottom: '32px',
                }}
              >
                ¿Qué incluye este servicio?
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {service.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        flexShrink: 0,
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: 'var(--yellow)',
                        display: 'grid',
                        placeItems: 'center',
                        marginTop: '2px',
                      }}
                    >
                      <svg width="10" height="10" viewBox="0 0 12 10" fill="none">
                        <path d="M1 5l3.5 3.5L11 1" stroke="#102028" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span style={{ fontSize: '15px', color: 'var(--ink)', lineHeight: 1.55 }}>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Duration + CTA card */}
            <div
              style={{
                background: 'var(--light)',
                borderRadius: '20px',
                padding: '32px',
                border: '1px solid var(--line)',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-jetbrains)',
                  fontSize: '11px',
                  color: 'var(--petrol)',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                }}
              >
                Duración estimada
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 700,
                  fontSize: '2rem',
                  color: 'var(--dark)',
                  letterSpacing: '-0.025em',
                  marginBottom: '24px',
                }}
              >
                {service.duration}
              </p>
              <p
                style={{
                  fontSize: '14px',
                  color: 'var(--ink-soft)',
                  lineHeight: 1.6,
                  marginBottom: '28px',
                }}
              >
                Los plazos varían según el tamaño de tu operación y disponibilidad del equipo. Te damos una estimación precisa en el diagnóstico inicial sin costo.
              </p>
              <a href="/contacto" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Solicitar diagnóstico gratuito
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Other services */}
        <section style={{ background: 'var(--light)', paddingBlock: 'clamp(48px,6vw,72px)' }}>
          <div className="container-sil">
            <h2
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.25rem,2.2vw,1.6rem)',
                color: 'var(--dark)',
                letterSpacing: '-0.02em',
                marginBottom: '24px',
              }}
            >
              Otros servicios
            </h2>
            <div
              style={{
                display: 'grid',
                gap: '12px',
                gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,260px),1fr))',
              }}
            >
              {services
                .filter((s) => s.slug !== service.slug)
                .map((s) => (
                  <a
                    key={s.slug}
                    href={`/servicios/${s.slug}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '14px 18px',
                      background: '#fff',
                      borderRadius: '12px',
                      border: '1px solid var(--line)',
                      textDecoration: 'none',
                      transition: 'all 0.25s var(--ease)',
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget
                      el.style.borderColor = 'var(--petrol)'
                      el.style.transform = 'translateY(-2px)'
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget
                      el.style.borderColor = 'var(--line)'
                      el.style.transform = 'translateY(0)'
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-jetbrains)',
                        fontSize: '11px',
                        color: 'var(--petrol)',
                        opacity: 0.6,
                        flexShrink: 0,
                      }}
                    >
                      {s.number}
                    </span>
                    <span style={{ fontFamily: 'var(--font-sora)', fontWeight: 600, fontSize: '13px', color: 'var(--dark)' }}>
                      {s.title}
                    </span>
                  </a>
                ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}

import type { Metadata } from 'next'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'
import { stats, team } from '@/src/lib/about-data'

export const metadata: Metadata = {
  title: 'Acerca de SIL — Soluciones Industriales y Logísticas',
  description: 'Conocé al equipo detrás de SIL: ingenieros industriales con más de 10 años optimizando operaciones de PyMEs en Buenos Aires.',
  alternates: { canonical: 'https://silsolucionesindustriales.com/acerca-de' },
  openGraph: {
    title: 'Acerca de SIL — Soluciones Industriales y Logísticas',
    description: 'Ingeniería industrial aplicada a la realidad de las PyMEs argentinas.',
    url: 'https://silsolucionesindustriales.com/acerca-de',
  },
}

const VALUES = [
  {
    title: 'Operación primero',
    body: 'No vendemos metodología. Caminamos tu depósito, entendemos tu realidad y diseñamos soluciones que funcionan en tu contexto específico.',
  },
  {
    title: 'Resultados medibles',
    body: 'Cada proyecto arranca con una línea de base y termina con métricas concretas. Si no podemos medir el impacto, no lo hacemos.',
  },
  {
    title: 'Sin sobreingeniería',
    body: 'Las mejores soluciones son las que tu equipo puede sostener sin nosotros. Evitamos complejidad innecesaria en cada decisión.',
  },
  {
    title: 'Acompañamiento real',
    body: 'Estamos en planta durante la implementación. No mandamos un manual y nos vamos — nos quedamos hasta ver que funciona.',
  },
]

export default function AcercaDePage() {
  const founder = team[0]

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
              background: 'radial-gradient(ellipse at 30% 60%,rgba(255,200,1,0.07),transparent 50%)',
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
              Quiénes somos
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
              Ingeniería industrial{' '}
              <em
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: 'var(--yellow)',
                }}
              >
                aplicada.
              </em>
            </h1>
            <p style={{ fontSize: 'clamp(15px,1.2vw,17px)', color: 'rgba(255,255,255,0.7)', lineHeight: 1.65, maxWidth: '560px' }}>
              SIL nació de la convicción de que las PyMEs argentinas merecen acceso a la misma metodología de mejora operativa que usan las grandes industrias — sin consultoras sobredimensionadas ni soluciones genéricas.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section
          style={{
            background: 'var(--light)',
            borderBottom: '1px solid var(--line)',
            paddingBlock: 'clamp(48px,6vw,64px)',
          }}
        >
          <div className="container-sil">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2,1fr)',
                gap: '24px',
              }}
              className="md:grid-cols-4"
            >
              {stats.map(({ number, label, suffix }) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <p
                    style={{
                      fontFamily: 'var(--font-sora)',
                      fontWeight: 700,
                      fontSize: 'clamp(2rem,3.5vw,2.8rem)',
                      color: 'var(--dark)',
                      letterSpacing: '-0.03em',
                      lineHeight: 1,
                      marginBottom: '8px',
                    }}
                  >
                    {number}
                    {suffix && (
                      <span
                        style={{
                          fontFamily: 'var(--font-fraunces)',
                          fontStyle: 'italic',
                          fontWeight: 400,
                          color: 'var(--petrol)',
                          fontSize: '0.7em',
                        }}
                      >
                        {suffix}
                      </span>
                    )}
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.4 }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder */}
        <section style={{ background: '#fff', paddingBlock: 'clamp(64px,8vw,96px)' }}>
          <div
            className="container-sil"
            style={{
              display: 'grid',
              gap: '56px',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,400px),1fr))',
              alignItems: 'center',
            }}
          >
            {/* Photo placeholder */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: '400px',
                  aspectRatio: '4/5',
                  borderRadius: '20px',
                  background: 'var(--surface)',
                  border: '2px dashed var(--yellow)',
                  display: 'grid',
                  placeItems: 'center',
                  transform: 'rotate(-2deg)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'><circle cx='14' cy='14' r='1' fill='%23114C5A' fill-opacity='0.08'/></svg>")`,
                    backgroundSize: '28px 28px',
                  }}
                />
                <div style={{ textAlign: 'center', position: 'relative' }}>
                  <p
                    style={{
                      fontFamily: 'var(--font-fraunces)',
                      fontStyle: 'italic',
                      fontSize: '48px',
                      color: 'var(--petrol)',
                      opacity: 0.4,
                      margin: 0,
                      lineHeight: 1,
                    }}
                  >
                    MR
                  </p>
                  <p style={{ fontFamily: 'var(--font-jetbrains)', fontSize: '10px', color: 'var(--petrol)', letterSpacing: '0.1em', marginTop: '8px' }}>
                    MG · Ing. Industrial
                  </p>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-jetbrains)',
                  fontSize: '11px',
                  color: 'var(--petrol)',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}
              >
                Fundador
              </p>
              <h2
                style={{
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 700,
                  fontSize: 'clamp(1.5rem,2.8vw,2.1rem)',
                  color: 'var(--dark)',
                  letterSpacing: '-0.025em',
                  marginBottom: '8px',
                }}
              >
                {founder.name}
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-jetbrains)',
                  fontSize: '12px',
                  color: 'var(--petrol)',
                  letterSpacing: '0.06em',
                  marginBottom: '24px',
                }}
              >
                {founder.role}
              </p>
              <p style={{ fontSize: 'clamp(14px,1.1vw,16px)', color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: '28px' }}>
                {founder.bio}
              </p>
              <a href="/contacto" className="btn btn-secondary">
                Agendar una charla
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Values */}
        <section
          style={{
            background: 'var(--light)',
            borderTop: '1px solid var(--line)',
            paddingBlock: 'clamp(64px,8vw,96px)',
          }}
        >
          <div className="container-sil">
            <h2
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.5rem,2.8vw,2rem)',
                color: 'var(--dark)',
                letterSpacing: '-0.025em',
                marginBottom: '40px',
                maxWidth: '480px',
              }}
            >
              Cómo trabajamos
            </h2>
            <div
              style={{
                display: 'grid',
                gap: '20px',
                gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,280px),1fr))',
              }}
            >
              {VALUES.map(({ title, body }) => (
                <div
                  key={title}
                  style={{
                    background: '#fff',
                    borderRadius: '16px',
                    padding: '28px',
                    border: '1px solid var(--line)',
                  }}
                >
                  <h3
                    style={{
                      fontFamily: 'var(--font-sora)',
                      fontWeight: 700,
                      fontSize: '15px',
                      color: 'var(--dark)',
                      letterSpacing: '-0.01em',
                      marginBottom: '10px',
                    }}
                  >
                    {title}
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--ink-soft)', lineHeight: 1.65 }}>{body}</p>
                </div>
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

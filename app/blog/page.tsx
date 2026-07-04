import type { Metadata } from 'next'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'

export const metadata: Metadata = {
  title: 'Blog — Lecciones del depósito | SIL',
  description: 'Notas de campo sobre gestión de inventarios, logística interna, 5S y mejora continua para PyMEs argentinas. Sin teoría inflada — solo lo que funciona.',
  alternates: { canonical: 'https://silsolucionesindustriales.com/blog' },
  openGraph: {
    title: 'Blog | SIL — Soluciones Industriales y Logísticas',
    description: 'Operación real. Notas cortas de campo para PyMEs industriales.',
    url: 'https://silsolucionesindustriales.com/blog',
  },
}

// Static post stubs — replace with MDX/CMS data when blog content is ready
const POSTS = [
  {
    slug: '5-kpis-deposito-pyme',
    cat: 'Gestión de stock',
    title: '5 KPIs que toda PyME debería medir en su depósito.',
    excerpt: 'La mayoría de las PyMEs no miden nada o miden lo de siempre. Te contamos cuáles son los cinco indicadores que realmente predicen problemas antes de que exploten.',
    date: '15 mar 2026',
    readTime: '8 min',
    gradient: 'linear-gradient(135deg,#172B36,#114C5A)',
  },
  {
    slug: 'como-implementamos-5s-sin-frenar-operacion',
    cat: 'Metodología 5S',
    title: 'Cómo implementamos 5S sin frenar la operación.',
    excerpt: 'El error más común al arrancar con 5S es intentar ordenar todo de golpe. Acá explicamos el enfoque por zonas que usamos para no parar la producción.',
    date: '2 mar 2026',
    readTime: '12 min',
    gradient: 'linear-gradient(135deg,#114C5A,#FF9932)',
  },
  {
    slug: 'diseno-depositos-errores-comunes',
    cat: 'Logística',
    title: 'Diseño de depósitos: los errores más comunes.',
    excerpt: 'Cuarenta por ciento de los problemas de picking que vemos tienen origen en el layout original del depósito. Te mostramos los patrones que se repiten.',
    date: '18 feb 2026',
    readTime: '10 min',
    gradient: 'linear-gradient(135deg,#FF9932,#FFC801)',
  },
]

const DOT_PATTERN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'><circle cx='14' cy='14' r='1' fill='%23ffffff' fill-opacity='0.12'/></svg>")`

export default function BlogPage() {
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
              background: 'radial-gradient(ellipse at 20% 60%,rgba(255,200,1,0.07),transparent 50%)',
              pointerEvents: 'none',
            }}
          />
          <div className="container-sil" style={{ position: 'relative', maxWidth: '640px' }}>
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
              Blog · Operación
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
              Lecciones del{' '}
              <em
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: 'var(--yellow)',
                }}
              >
                depósito.
              </em>
            </h1>
            <p style={{ fontSize: 'clamp(15px,1.2vw,17px)', color: 'rgba(255,255,255,0.7)', lineHeight: 1.65 }}>
              Notas cortas de campo. Sin teoría inflada — solo lo que funciona cuando hay producto en la rampa.
            </p>
          </div>
        </section>

        {/* Posts grid */}
        <section style={{ background: 'var(--light)', paddingBlock: 'clamp(64px,8vw,96px)' }}>
          <div className="container-sil">
            <div
              style={{
                display: 'grid',
                gap: '20px',
                gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))',
              }}
            >
              {POSTS.map((post, i) => (
                <article
                  key={post.slug}
                  style={{
                    background: '#fff',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    border: '1px solid var(--line)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <a href={`/blog/${post.slug}`} style={{ display: 'contents' }}>
                    {/* Gradient header */}
                    <div
                      style={{
                        height: '180px',
                        background: post.gradient,
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          backgroundImage: DOT_PATTERN,
                          backgroundSize: '28px 28px',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          alignItems: 'flex-end',
                          justifyContent: 'space-between',
                          padding: '16px 20px',
                        }}
                      >
                        <span
                          style={{
                            background: 'rgba(255,255,255,0.15)',
                            backdropFilter: 'blur(8px)',
                            WebkitBackdropFilter: 'blur(8px)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: '#fff',
                            fontFamily: 'var(--font-sora)',
                            fontWeight: 600,
                            fontSize: '11px',
                            padding: '5px 10px',
                            borderRadius: '999px',
                          }}
                        >
                          {post.cat}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-jetbrains)',
                            fontSize: '11px',
                            color: 'rgba(255,255,255,0.4)',
                            letterSpacing: '0.06em',
                          }}
                          aria-hidden="true"
                        >
                          / {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    {/* Body */}
                    <div style={{ padding: '22px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <h2
                        style={{
                          fontFamily: 'var(--font-sora)',
                          fontWeight: 700,
                          fontSize: '16px',
                          color: 'var(--dark)',
                          lineHeight: 1.35,
                          letterSpacing: '-0.01em',
                          flex: 1,
                          margin: 0,
                        }}
                      >
                        {post.title}
                      </h2>
                      <p style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.55, margin: 0 }}>
                        {post.excerpt}
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          gap: '12px',
                          fontSize: '12px',
                          color: 'var(--ink-soft)',
                          fontFamily: 'var(--font-jetbrains)',
                          letterSpacing: '0.02em',
                        }}
                      >
                        <span>{post.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime} de lectura</span>
                      </div>
                    </div>
                  </a>
                </article>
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

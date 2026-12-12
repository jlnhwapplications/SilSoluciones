'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, staggerContainer, viewport, safeVariants } from '@/src/lib/motion'

const POSTS = [
  {
    slug: '5-kpis-deposito-pyme',
    cat: 'Gestión de stock',
    num: '01',
    title: '5 KPIs que toda PyME debería medir en su depósito.',
    date: '15 mar 2026',
    readTime: '8 min de lectura',
    gradient: 'linear-gradient(135deg,#172B36,#114C5A)',
  },
  {
    slug: 'como-implementamos-5s-sin-frenar-operacion',
    cat: 'Metodología 5S',
    num: '02',
    title: 'Cómo implementamos 5S sin frenar la operación.',
    date: '2 mar 2026',
    readTime: '12 min de lectura',
    gradient: 'linear-gradient(135deg,#114C5A,#FF9932)',
  },
  {
    slug: 'diseno-depositos-errores-comunes',
    cat: 'Logística',
    num: '03',
    title: 'Diseño de depósitos: los errores más comunes.',
    date: '18 feb 2026',
    readTime: '10 min de lectura',
    gradient: 'linear-gradient(135deg,#FF9932,#FFC801)',
  },
]

// Dot-grid SVG pattern used across section headers
const DOT_PATTERN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'><circle cx='14' cy='14' r='1' fill='%23ffffff' fill-opacity='0.12'/></svg>")`

export default function BlogPreview() {
  const reduced = useReducedMotion()

  return (
    <section
      id="blog"
      style={{ background: 'var(--light)', paddingBlock: 'clamp(64px,8vw,96px)' }}
    >
      <div className="container-sil">
        {/* Head row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '24px',
            marginBottom: '48px',
          }}
        >
          <motion.div
            variants={safeVariants(staggerContainer, reduced)}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            style={{ maxWidth: '560px' }}
          >
            <motion.div
              variants={safeVariants(fadeUp, reduced)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontFamily: 'var(--font-jetbrains)',
                fontSize: '11px',
                color: 'var(--petrol)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}
            >
              <span style={{ width: '24px', height: '1px', background: 'var(--petrol)', flexShrink: 0 }} aria-hidden="true" />
              Blog · Operación
            </motion.div>
            <motion.h2
              variants={safeVariants(fadeUp, reduced)}
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.85rem,3.6vw,2.75rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.025em',
                color: 'var(--dark)',
                textWrap: 'balance',
                marginBottom: '16px',
              } as React.CSSProperties}
            >
              Lecciones del depósito.
            </motion.h2>
            <motion.p
              variants={safeVariants(fadeUp, reduced)}
              style={{ fontSize: 'clamp(15px,1.2vw,17px)', color: 'var(--ink-soft)', lineHeight: 1.6 }}
            >
              Notas cortas de campo. Sin teoría inflada — solo lo que funciona cuando hay producto en la rampa.
            </motion.p>
          </motion.div>

          {/* Desktop CTA */}
          <motion.a
            href="/blog"
            className="btn btn-secondary btn-sm hidden md:inline-flex"
            variants={safeVariants(fadeUp, reduced)}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            Ver todos los artículos
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </motion.a>
        </div>

        {/* Cards grid */}
        <motion.div
          variants={safeVariants(staggerContainer, reduced)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{
            display: 'grid',
            gap: '20px',
            gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))',
          }}
        >
          {POSTS.map((post) => (
            <motion.article
              key={post.slug}
              variants={safeVariants(fadeUp, reduced)}
              style={{
                background: '#fff',
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid var(--line)',
                transition: 'all 0.4s var(--ease)',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
              }}
              whileHover={reduced ? undefined : { y: -4, boxShadow: '0 24px 48px rgba(10,20,25,0.12)' }}
            >
              <a href={`/blog/${post.slug}`} style={{ display: 'contents' }} tabIndex={0}>
                {/* Coloured header */}
                <div
                  style={{
                    height: '180px',
                    background: post.gradient,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Dot texture overlay */}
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
                      / {post.num}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding: '22px 22px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-sora)',
                      fontWeight: 700,
                      fontSize: '16px',
                      color: 'var(--dark)',
                      lineHeight: 1.35,
                      letterSpacing: '-0.01em',
                      flex: 1,
                    }}
                  >
                    {post.title}
                  </h3>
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
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </motion.div>

        {/* Mobile CTA */}
        <div style={{ textAlign: 'center', marginTop: '40px' }} className="md:hidden">
          <Link href="/blog" className="btn btn-secondary">
            Ver todos los artículos
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, fadeLeft, staggerContainer, viewport, safeVariants } from '@/src/lib/motion'

const DIFF_CARDS = [
  {
    num: '01',
    title: 'Field-based, no de escritorio',
    desc: 'Caminamos tu operación antes de proponer nada.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'IA aplicada',
    desc: 'Usamos IA donde acelera al equipo, no como producto.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="2" x2="9" y2="4" />
        <line x1="15" y1="2" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="22" />
        <line x1="15" y1="20" x2="15" y2="22" />
        <line x1="2" y1="9" x2="4" y2="9" />
        <line x1="2" y1="15" x2="4" y2="15" />
        <line x1="20" y1="9" x2="22" y2="9" />
        <line x1="20" y1="15" x2="22" y2="15" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Hasta ver resultados',
    desc: 'Acompañamos la implementación. No somos fábrica de informes.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </svg>
    ),
  },
]

const ICON_CLOCK = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

const ICON_BRIEFCASE = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    <path d="M2 13h20" />
  </svg>
)

const ICON_PIN = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

type CredentialItem =
  | { kind: 'figure'; icon: React.ReactNode; value: string; unit: string; caption: string }
  | { kind: 'place'; icon: React.ReactNode; value: string; caption: string }

const STATS: CredentialItem[] = [
  { kind: 'figure', icon: ICON_CLOCK, value: '+10', unit: 'años', caption: 'En operaciones' },
  { kind: 'figure', icon: ICON_BRIEFCASE, value: '+20', unit: 'proyectos', caption: 'En PyMEs' },
  { kind: 'place', icon: ICON_PIN, value: 'San Nicolás', caption: 'Buenos Aires' },
  { kind: 'place', icon: ICON_PIN, value: 'Rosario', caption: 'Santa Fe' },
]

export default function About() {
  const reduced = useReducedMotion()

  return (
    <section
      id="acerca"
      style={{
        background: 'var(--light)',
        paddingBlock: 'clamp(64px,8vw,96px)',
      }}
    >
      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
        @media (min-width: 900px) {
          .about-grid { grid-template-columns: 45fr 55fr !important; }
        }
        @media (min-width: 900px) {
          .about-card { aspect-ratio: 4/5 !important; }
        }
        @media (min-width: 640px) {
          .about-diff-grid { grid-template-columns: repeat(3,1fr) !important; }
          /* Two lines tall, so descriptions share a baseline across the row */
          .about-diff-title { min-height: 2.6em; }
          /* Subgrid: the title row matches the tallest title in the row,
             so descriptions align even when a title wraps to 3 lines. */
          @supports (grid-template-rows: subgrid) {
            .about-diff-grid { grid-template-rows: auto auto auto; row-gap: 0 !important; }
            .about-diff-card { display: grid; grid-row: span 3; grid-template-rows: subgrid; align-content: start; }
          }
        }

        /* Credentials strip: 4 columns, 2x2 when the strip itself is narrow
           (phones, and the squeezed About column around 900-1150px). */
        .about-stats { container-type: inline-size; }
        .about-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }
        .about-stat {
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
          padding: 8px 16px;
        }
        .about-stat + .about-stat { border-left: 1px solid rgba(17,43,54,0.12); }
        @container (max-width: 559px) {
          .about-stats-grid { grid-template-columns: repeat(2, 1fr); }
          .about-stat:nth-child(odd) { border-left: none; }
          .about-stat:nth-child(n+3) {
            border-top: 1px solid rgba(17,43,54,0.12);
            margin-top: 8px;
            padding-top: 16px;
          }
        }
      `}</style>

      <div
        className="about-grid container-sil"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '48px',
          alignItems: 'start',
        }}
      >
        {/* ── LEFT: Profile Card ── */}
        <motion.div
          variants={safeVariants(fadeLeft, reduced)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div
            className="about-card"
            style={{
              aspectRatio: '3/4',
              borderRadius: '20px',
              background: 'linear-gradient(135deg,#172B36 0%,#114C5A 100%)',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(10,20,25,0.18)',
            }}
          >
            {/* Founder photo */}
            <Image
              src="/images/martin-gonzalez.jpg"
              alt="Martín González Ragolía, Ingeniero Industrial y fundador de SIL"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
              quality={90}
            />

            {/* Scrims — keep badge + nameplate legible over the photo */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '30%',
                background: 'linear-gradient(to bottom, rgba(10,20,25,0.75), transparent)',
                pointerEvents: 'none',
                zIndex: 1,
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '45%',
                background: 'linear-gradient(to top, rgba(10,20,25,0.92) 20%, transparent)',
                pointerEvents: 'none',
                zIndex: 1,
              }}
            />

            {/* Top-left availability badge */}
            <div
              style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#FFC801',
                color: '#102028',
                fontFamily: 'var(--font-sora)',
                fontWeight: 600,
                fontSize: '11px',
                padding: '6px 14px',
                borderRadius: '999px',
                letterSpacing: '0.02em',
                zIndex: 2,
              }}
            >
              <span
                style={{
                  color: '#25D366',
                  fontSize: '10px',
                  animation: 'pulse-dot 2s ease-in-out infinite',
                }}
                aria-hidden="true"
              >
                ●
              </span>
              DISPONIBLE · 2 CUPOS
            </div>

            {/* Bottom nameplate */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'rgba(10,20,25,0.75)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                zIndex: 2,
              }}
            >
              {/* MG avatar square */}
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: '#FFC801',
                  color: '#102028',
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 800,
                  fontSize: '16px',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
                aria-hidden="true"
              >
                MG
              </div>
              {/* Name + degree + role — the degree carries the emphasis */}
              <div
                style={{
                  minWidth: 0,
                  textShadow: '0 1px 4px rgba(0,0,0,0.45), 0 0 16px rgba(0,0,0,0.20)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontWeight: 700,
                    fontSize: 'clamp(0.9rem, 1.6vw, 1.05rem)',
                    color: 'var(--light)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.02em',
                    lineHeight: 1.25,
                  }}
                >
                  Martín González Ragolía
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontWeight: 600,
                    fontSize: 'clamp(0.82rem, 1.4vw, 0.95rem)',
                    color: 'var(--yellow)',
                    lineHeight: 1.3,
                    marginTop: '3px',
                  }}
                >
                  Ingeniero Industrial
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-inter)',
                    fontWeight: 400,
                    fontSize: '0.78rem',
                    color: 'rgba(241,246,244,0.6)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    lineHeight: 1.3,
                    marginTop: '3px',
                  }}
                >
                  Fundador de SIL
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── RIGHT: Content ── */}
        <motion.div
          variants={safeVariants(staggerContainer, reduced)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {/* Eyebrow */}
          <motion.div
            variants={safeVariants(fadeUp, reduced)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontFamily: 'var(--font-jetbrains)',
              fontSize: '11px',
              color: 'var(--petrol)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            <span style={{ width: '20px', height: '1px', background: 'var(--yellow)', flexShrink: 0 }} aria-hidden="true" />
            SOBRE SIL
          </motion.div>

          {/* H2 */}
          <motion.h2
            variants={safeVariants(fadeUp, reduced)}
            style={{ marginBottom: '20px', lineHeight: 1.08 }}
          >
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(2rem,4vw,3rem)',
                color: 'var(--dark)',
                letterSpacing: '-0.025em',
              }}
            >
              Consultoría que
            </span>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-fraunces)',
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: 'clamp(2rem,4vw,3rem)',
                color: 'var(--petrol)',
                letterSpacing: '-0.02em',
              }}
            >
              camina el depósito.
            </span>
          </motion.h2>

          {/* Lead paragraph */}
          <motion.p
            variants={safeVariants(fadeUp, reduced)}
            style={{
              fontSize: 'clamp(15px,1.4vw,17px)',
              color: 'var(--dark)',
              lineHeight: 1.6,
              fontWeight: 400,
              marginBottom: '14px',
            }}
          >
            SIL es una consultora{' '}
            <em
              style={{
                fontFamily: 'var(--font-fraunces)',
                fontStyle: 'italic',
                fontWeight: 400,
                color: 'var(--petrol)',
                textDecoration: 'underline',
                textDecorationColor: 'rgba(17,76,90,0.4)',
                textUnderlineOffset: '3px',
              }}
            >
              especializada en logística, gestión de stock y procesos operativos
            </em>{' '}
            para PyMEs en crecimiento.
          </motion.p>

          {/* Body paragraph */}
          <motion.p
            variants={safeVariants(fadeUp, reduced)}
            style={{
              fontSize: '15px',
              color: 'var(--ink-soft)',
              lineHeight: 1.65,
              marginBottom: '28px',
            }}
          >
            Acompañamos a empresas en crecimiento a ordenar su operación, mejorar el control y
            trabajar con procesos claros y medibles. Caminamos el depósito antes de proponer nada
            — y nos quedamos hasta ver el resultado.
          </motion.p>

          {/* Differentiator cards */}
          <motion.div
            variants={safeVariants(fadeUp, reduced)}
            className="about-diff-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '12px',
              marginBottom: '16px',
            }}
          >
            {DIFF_CARDS.map(({ num, title, desc, icon }) => (
              <div
                key={num}
                className="about-diff-card"
                style={{
                  background: '#fff',
                  border: '1px solid var(--line)',
                  borderRadius: '14px',
                  padding: '20px 18px',
                }}
              >
                {/* Top row: icon + number */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--petrol)' }}>{icon}</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-jetbrains)',
                      fontSize: '11px',
                      color: 'var(--ink-soft)',
                    }}
                  >
                    {num}
                  </span>
                </div>
                {/* Title */}
                <h3
                  className="about-diff-title"
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontWeight: 600,
                    fontSize: '15px',
                    color: 'var(--dark)',
                    marginTop: '12px',
                    marginBottom: '6px',
                    lineHeight: 1.3,
                  }}
                >
                  {title}
                </h3>
                {/* Desc */}
                <div
                  style={{
                    fontFamily: 'var(--font-inter)',
                    fontSize: '13px',
                    color: 'var(--ink-soft)',
                    lineHeight: 1.5,
                  }}
                >
                  {desc}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Credentials strip */}
          <motion.div
            variants={safeVariants(fadeUp, reduced)}
            className="about-stats"
            style={{
              background: 'var(--surface)',
              borderRadius: '14px',
              padding: '18px 24px',
              marginBottom: '24px',
            }}
          >
            <div className="about-stats-grid">
              {STATS.map((item) => (
                <div key={item.value} className="about-stat">
                  <span style={{ color: 'var(--petrol)' }}>{item.icon}</span>
                  {item.kind === 'figure' ? (
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', whiteSpace: 'nowrap' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-sora)',
                          fontWeight: 800,
                          fontSize: '22px',
                          color: 'var(--dark)',
                          lineHeight: 1,
                        }}
                      >
                        {item.value}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-sora)',
                          fontWeight: 400,
                          fontSize: '13px',
                          color: 'var(--ink-soft)',
                        }}
                      >
                        {item.unit}
                      </span>
                    </div>
                  ) : (
                    <span
                      style={{
                        fontFamily: 'var(--font-sora)',
                        fontWeight: 700,
                        fontSize: '18px',
                        color: 'var(--dark)',
                        lineHeight: 1.15,
                        textWrap: 'balance',
                      }}
                    >
                      {item.value}
                    </span>
                  )}
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: 'var(--ink-soft)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                    }}
                  >
                    {item.caption}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA row */}
          <motion.div
            variants={safeVariants(fadeUp, reduced)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '12px',
            }}
          >
            <a href="#contacto" className="btn btn-primary" style={{ fontSize: '15px', padding: '14px 28px' }}>
              Hablemos de tu operación
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#25D366',
                  flexShrink: 0,
                }}
                aria-hidden="true"
              />
              <span
                style={{
                  fontFamily: 'var(--font-jetbrains)',
                  fontSize: '11px',
                  color: 'var(--petrol)',
                  letterSpacing: '0.04em',
                }}
              >
                RESPONDO EN &lt; 24HS
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

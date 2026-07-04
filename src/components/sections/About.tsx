'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, fadeLeft, staggerContainer, viewport } from '@/src/lib/motion'

const HEX_PATTERN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'><g fill='none' stroke='%23ffffff' stroke-width='1'><path d='M30 0 L60 30 L30 60 L0 30 Z'/></g></svg>")`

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
    title: 'IA aplicada, no por moda',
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

const STATS = [
  {
    label: 'OPERACIÓN',
    value: '8+',
    unit: 'años',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    label: 'RELEVADAS',
    value: '40+',
    unit: 'PyMEs',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: '',
    value: 'San Nicolás',
    unit: '· BA',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: '',
    value: 'UTN ·',
    unit: 'Ing. Industrial',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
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
          .about-stats-grid { grid-template-columns: repeat(4,1fr) !important; }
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
          variants={reduced ? undefined : fadeLeft}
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
            {/* Diamond pattern overlay */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: HEX_PATTERN,
                backgroundSize: '60px 60px',
                opacity: 0.06,
                pointerEvents: 'none',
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

            {/* Center placeholder */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                zIndex: 1,
              }}
            >
              {/* Camera icon */}
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
              <span
                style={{
                  fontFamily: 'var(--font-jetbrains)',
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.4)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  textAlign: 'center',
                  lineHeight: 1.5,
                }}
              >
                FOTO DE PERFIL · MARTÍN GONZÁLEZ RAGOLÍA
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-jetbrains)',
                  fontSize: '10px',
                  color: 'rgba(255,255,255,0.25)',
                  letterSpacing: '0.06em',
                }}
              >
                RATIO 4:5 · 1280×1500
              </span>
              {/* TODO: Replace with <Image> pointing to /images/martin-gonzalez.jpg — ratio 4:5, 1280×1500px */}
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
              {/* Name + title */}
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontWeight: 700,
                    fontSize: '13px',
                    color: '#fff',
                    lineHeight: 1.3,
                  }}
                >
                  MARTÍN GONZÁLEZ RAGOLÍA
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-jetbrains)',
                    fontSize: '10px',
                    color: 'rgba(255,255,255,0.55)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginTop: '2px',
                  }}
                >
                  ING. INDUSTRIAL · FOUNDER
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── RIGHT: Content ── */}
        <motion.div
          variants={reduced ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {/* Eyebrow */}
          <motion.div
            variants={reduced ? undefined : fadeUp}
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
            variants={reduced ? undefined : fadeUp}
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
            variants={reduced ? undefined : fadeUp}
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
            variants={reduced ? undefined : fadeUp}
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
            variants={reduced ? undefined : fadeUp}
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
                <div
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
                </div>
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
            variants={reduced ? undefined : fadeUp}
            style={{
              background: 'var(--surface)',
              borderRadius: '14px',
              padding: '18px 24px',
              marginBottom: '24px',
            }}
          >
            <div
              className="about-stats-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2,1fr)',
                gap: 0,
              }}
            >
              {STATS.map(({ label, value, unit, icon }, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '4px',
                    padding: '8px 16px',
                    borderLeft: i > 0 ? '1px solid rgba(17,43,54,0.12)' : undefined,
                  }}
                >
                  <span style={{ color: 'var(--petrol)' }}>{icon}</span>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-sora)',
                        fontWeight: 700,
                        fontSize: '22px',
                        color: 'var(--dark)',
                        lineHeight: 1,
                      }}
                    >
                      {value}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-sora)',
                        fontWeight: 400,
                        fontSize: '13px',
                        color: 'var(--ink-soft)',
                      }}
                    >
                      {unit}
                    </span>
                  </div>
                  {label && (
                    <span
                      style={{
                        fontFamily: 'var(--font-jetbrains)',
                        fontSize: '10px',
                        color: 'var(--ink-soft)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA row */}
          <motion.div
            variants={reduced ? undefined : fadeUp}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <a href="#contacto" className="btn btn-primary" style={{ fontSize: '15px', padding: '14px 28px' }}>
              Hablemos de tu operación
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#biografia" className="btn btn-secondary" style={{ fontSize: '15px', padding: '14px 28px' }}>
              Leer biografía completa
            </a>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginLeft: '4px',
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

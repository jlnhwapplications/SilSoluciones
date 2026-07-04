'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, staggerContainer, viewport } from '@/src/lib/motion'

const STATS = [
  { num: '−35', accent: '%', label: 'Reducción de faltantes promedio en clientes activos.' },
  { num: '8', accent: '+', label: 'Años de experiencia operativa en planta y depósito.' },
  { num: '120', accent: '', label: 'Días para ver resultados medibles en operación.' },
  { num: '06', accent: '', label: 'Servicios especializados para PyMEs argentinas.' },
]

export default function Stats() {
  const reduced = useReducedMotion()

  return (
    <section
      style={{
        background: 'var(--dark)',
        color: '#fff',
        paddingBlock: 'clamp(64px,8vw,96px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Yellow radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 20% 50%,rgba(255,200,1,0.08),transparent 50%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-sil" style={{ position: 'relative' }}>
        <motion.div
          variants={reduced ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2,1fr)',
            gap: '24px',
          }}
          className="md:grid-cols-4"
        >
          {STATS.map(({ num, accent, label }) => (
            <motion.div
              key={num + accent}
              variants={reduced ? undefined : fadeUp}
              style={{
                paddingLeft: '24px',
                paddingBlock: '24px 4px',
                borderLeft: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 700,
                  fontSize: 'clamp(2.4rem,4.2vw,3.4rem)',
                  lineHeight: 1,
                  color: '#fff',
                  letterSpacing: '-0.03em',
                  marginBottom: '12px',
                }}
              >
                {num}
                {accent && (
                  <span
                    style={{
                      fontFamily: 'var(--font-fraunces)',
                      fontStyle: 'italic',
                      fontWeight: 400,
                      color: 'var(--yellow)',
                      fontSize: '0.7em',
                    }}
                  >
                    {accent}
                  </span>
                )}
              </div>
              <p
                style={{
                  fontSize: '13px',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 1.5,
                  maxWidth: '180px',
                }}
              >
                {label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

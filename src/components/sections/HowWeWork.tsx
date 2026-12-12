'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, staggerContainer, viewport, safeVariants } from '@/src/lib/motion'

const STEPS = [
  {
    num: '01',
    title: 'Relevamiento',
    body: 'Caminamos tu depósito, hablamos con tu equipo y analizamos la operación real — no la que está en el manual.',
    circleStyle: {
      background: 'var(--yellow)',
      color: '#102028',
      boxShadow: '0 12px 32px rgba(255,200,1,0.32),inset 0 1px 0 rgba(255,255,255,0.4)',
    },
  },
  {
    num: '02',
    title: 'Diagnóstico',
    body: 'Identificamos qué funciona, qué estorba y dónde está el mayor potencial de mejora para tu volumen.',
    circleStyle: {
      background: 'var(--petrol)',
      color: '#fff',
      boxShadow: '0 12px 32px rgba(17,76,90,0.3),inset 0 1px 0 rgba(255,255,255,0.12)',
    },
  },
  {
    num: '03',
    title: 'Implementación',
    body: 'Acompañamos la ejecución hasta verla funcionar. Formamos al equipo y medimos resultados con vos.',
    circleStyle: {
      background: 'var(--dark)',
      color: '#fff',
      boxShadow: '0 12px 32px rgba(10,20,25,0.3),inset 0 1px 0 rgba(255,255,255,0.08)',
    },
  },
]

export default function HowWeWork() {
  const reduced = useReducedMotion()

  return (
    <section
      style={{
        background: '#fff',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        paddingBlock: 'clamp(64px,8vw,96px)',
      }}
    >
      <div className="container-sil">
        {/* Section head */}
        <motion.div
          variants={safeVariants(staggerContainer, reduced)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ maxWidth: '560px', marginInline: 'auto', textAlign: 'center', marginBottom: '56px' }}
        >
          <motion.div
            variants={safeVariants(fadeUp, reduced)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              fontFamily: 'var(--font-jetbrains)',
              fontSize: '11px',
              color: 'var(--petrol)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            Cómo trabajamos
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
            } as React.CSSProperties}
          >
            Tres pasos.{' '}
            <em style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontWeight: 400, color: 'var(--petrol)' }}>
              Sin fricción.
            </em>
          </motion.h2>
        </motion.div>

        {/* Stepper */}
        <motion.div
          variants={safeVariants(staggerContainer, reduced)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))',
            gap: '24px',
            position: 'relative',
          }}
        >
          {STEPS.map(({ num, title, body, circleStyle }) => (
            <motion.div
              key={num}
              variants={safeVariants(fadeUp, reduced)}
              style={{
                position: 'relative',
                textAlign: 'center',
                padding: '24px 16px',
              }}
            >
              {/* Circle */}
              <div
                style={{
                  width: '88px',
                  height: '88px',
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 24px',
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 700,
                  fontSize: '30px',
                  letterSpacing: '-0.02em',
                  transition: 'transform 0.35s var(--ease)',
                  ...circleStyle,
                }}
              >
                {num}
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 700,
                  fontSize: '18px',
                  color: 'var(--dark)',
                  letterSpacing: '-0.01em',
                  marginBottom: '12px',
                }}
              >
                {title}
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--ink-soft)', lineHeight: 1.65, maxWidth: '280px', marginInline: 'auto' }}>
                {body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

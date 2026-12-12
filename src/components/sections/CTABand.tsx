'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, staggerContainer, viewport, safeVariants } from '@/src/lib/motion'

const WA_URL = 'https://wa.me/543364688954?text=' + encodeURIComponent('Hola, me gustaría agendar un diagnóstico gratuito de mi operación.')

export default function CTABand() {
  const reduced = useReducedMotion()

  return (
    <section
      id="contacto"
      style={{
        background: 'linear-gradient(180deg,#0F2129 0%,#172B36 100%)',
        color: '#fff',
        textAlign: 'center',
        paddingBlock: 'clamp(64px,8vw,96px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Radial yellow glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center,rgba(255,200,1,0.10),transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        className="container-sil"
        style={{ position: 'relative', maxWidth: '760px', marginInline: 'auto' }}
        variants={safeVariants(staggerContainer, reduced)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <motion.h2
          variants={safeVariants(fadeUp, reduced)}
          style={{
            fontFamily: 'var(--font-sora)',
            fontWeight: 700,
            fontSize: 'clamp(2rem,4vw,3rem)',
            letterSpacing: '-0.03em',
            lineHeight: 1.08,
            textWrap: 'balance',
          } as React.CSSProperties}
        >
          ¿Hablemos de{' '}
          <em
            style={{
              fontFamily: 'var(--font-fraunces)',
              fontStyle: 'italic',
              fontWeight: 400,
              color: 'var(--yellow)',
            }}
          >
            tu operación
          </em>
          ?
        </motion.h2>

        <motion.p
          variants={safeVariants(fadeUp, reduced)}
          style={{
            color: 'rgba(255,255,255,0.7)',
            margin: '24px auto 36px',
            maxWidth: '520px',
            fontSize: 'clamp(15px,1.2vw,17px)',
            lineHeight: 1.65,
          }}
        >
          Contanos dónde estás parado. En 30 minutos te decimos si podemos ayudarte y cómo. Sin
          compromiso, sin venta forzada.
        </motion.p>

        <motion.div
          variants={safeVariants(fadeUp, reduced)}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a href="#contacto" className="btn btn-primary">
            Agendar diagnóstico gratuito
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4a7.94 7.94 0 0 0-6.88 11.9L4 20l4.22-1.1a7.94 7.94 0 0 0 3.82.98h.01a7.94 7.94 0 0 0 7.94-7.94 7.9 7.9 0 0 0-2.39-5.62zm-5.55 12.21h-.01a6.59 6.59 0 0 1-3.36-.92l-.24-.14-2.5.66.67-2.44-.16-.25a6.6 6.6 0 1 1 5.6 3.09zm3.62-4.94c-.2-.1-1.17-.58-1.35-.64-.18-.07-.31-.1-.45.1s-.51.64-.63.77c-.11.13-.23.15-.43.05s-.84-.31-1.59-.99c-.59-.52-.98-1.17-1.1-1.37-.11-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.11.13-.2.2-.33.07-.13.03-.25-.02-.35-.05-.1-.45-1.08-.62-1.48-.16-.39-.33-.34-.45-.34-.11 0-.25-.02-.38-.02s-.35.05-.53.25c-.18.2-.7.68-.7 1.66s.71 1.93.81 2.06c.1.13 1.41 2.15 3.41 3.01.48.21.85.33 1.14.42.48.15.91.13 1.26.08.38-.06 1.17-.48 1.34-.94.17-.46.17-.86.12-.94-.05-.08-.18-.13-.38-.23z" />
            </svg>
            Escribinos por WhatsApp
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

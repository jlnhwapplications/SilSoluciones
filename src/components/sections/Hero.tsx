'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, staggerContainer, safeVariants, instantTransition } from '@/src/lib/motion'

const HEX_PATTERN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'><g fill='none' stroke='%23ffffff' stroke-width='1'><path d='M30 0 L60 30 L30 60 L0 30 Z'/></g></svg>")`

export default function Hero() {
  const reduced = useReducedMotion()

  return (
    <>
      {/* Float keyframes — injected once */}
      <style>{`
        @keyframes floatA {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes floatB {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(8px); }
        }
        /* CSS, not JS: the server can't know the preference, and React keeps the
           server-rendered animation style on hydration. */
        @media (prefers-reduced-motion: reduce) {
          .hero-metric-panel { animation: none !important; }
        }
      `}</style>

      <section
        style={{
          background: 'linear-gradient(180deg,#172B36 0%,#0F2129 100%)',
          color: '#fff',
          /* top padding accounts for fixed navbar (~72px) + breathing room */
          paddingTop: 'clamp(112px,14vw,160px)',
          paddingBottom: 'clamp(72px,10vw,120px)',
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
            background: 'radial-gradient(ellipse at 70% 40%,rgba(255,200,1,0.07),transparent 55%)',
            pointerEvents: 'none',
          }}
        />

        {/* Two-column grid: text 60% | panels 40% */}
        <style>{`
          @media (min-width: 1024px) {
            .hero-grid { grid-template-columns: 60fr 40fr !important; }
          }
        `}</style>
        <div
          className="hero-grid container-sil"
          style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '48px',
            alignItems: 'center',
          }}
        >
            {/* ── Left column — copy ── */}
            <motion.div
              variants={safeVariants(staggerContainer, reduced)}
              initial="hidden"
              animate="visible"
            >
              {/* Eyebrow pill */}
              <motion.span
                variants={safeVariants(fadeUp, reduced)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 14px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(16px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(16px) saturate(180%)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 600,
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.86)',
                  letterSpacing: '0.01em',
                  textShadow: '0 1px 4px rgba(0,0,0,0.45)',
                  marginBottom: '0',
                }}
              >
                <span style={{ color: 'var(--yellow)', fontSize: '13px' }} aria-hidden="true">✦</span>
                Consultoría logística e industrial · Argentina
              </motion.span>

              {/* H1 */}
              <motion.h1
                variants={safeVariants(fadeUp, reduced)}
                style={{
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 700,
                  fontSize: 'clamp(2.1rem,5.2vw,3.75rem)',
                  lineHeight: 1.04,
                  letterSpacing: '-0.025em',
                  margin: '24px 0 20px',
                  textWrap: 'balance',
                  textShadow: '0 1px 4px rgba(0,0,0,0.45),0 0 16px rgba(0,0,0,0.20)',
                } as React.CSSProperties}
              >
                Tu operación creció.<br />
                <em
                  style={{
                    fontFamily: 'var(--font-fraunces)',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    color: 'var(--yellow)',
                  }}
                >
                  Tus procesos no.
                </em>
              </motion.h1>

              {/* Body */}
              <motion.p
                variants={safeVariants(fadeUp, reduced)}
                style={{
                  fontSize: 'clamp(15px,1.3vw,18px)',
                  color: 'rgba(255,255,255,0.78)',
                  lineHeight: 1.65,
                  maxWidth: '520px',
                  marginBottom: '32px',
                  textShadow: '0 1px 4px rgba(0,0,0,0.3)',
                }}
              >
                Ayudamos a PyMEs a ordenar su logística, su stock y sus procesos internos. Combinamos
                relevamiento en campo con tecnología aplicada para recuperar el control y aumentar la
                eficiencia operativa.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={safeVariants(fadeUp, reduced)}
                className="flex flex-wrap gap-3"
                style={{ marginBottom: '36px' }}
              >
                <a href="#contacto" className="btn btn-primary">
                  Solicitar diagnóstico
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>
                <a href="#servicios" className="btn btn-glass">Ver servicios</a>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                variants={safeVariants(fadeUp, reduced)}
                className="flex flex-wrap gap-4"
              >
                {['San Nicolás, BA', '+10 años en planta', 'PyMEs argentinas'].map((t) => (
                  <span
                    key={t}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                      color: 'rgba(255,255,255,0.5)',
                      fontFamily: 'var(--font-jetbrains)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--yellow)', flexShrink: 0 }} aria-hidden="true" />
                    {t}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* ── Right column — metric panels (lg+ only) ── */}
            <div
              aria-hidden="true"
              className="hidden lg:block"
              style={{ position: 'relative', height: '420px' }}
            >
              <MetricPanel
                indicatorLabel="INDICADOR 01 · STOCK"
                kpiTag="KPI/CONF"
                sign=""
                number="98"
                unit="%"
                boldDesc="Confiabilidad"
                italicDesc="de inventario"
                body="Promedio en clientes activos tras 120 días de implementación."
                posStyle={{ top: 0, left: 0 }}
                animName="floatA"
                animDelay="0s"
                entryDelay={0.2}
                reduced={reduced ?? false}
                showTrendLine={false}
              />
              <MetricPanel
                indicatorLabel="INDICADOR 02 · OPS"
                kpiTag="KPI/EFI"
                sign="+"
                number="22"
                unit="%"
                boldDesc="Eficiencia"
                italicDesc="operativa"
                body="Mejora promedio de tiempos operativos, medida en planta después de la implementación."
                posStyle={{ top: '225px', left: '80px' }}
                animName="floatB"
                animDelay="0.3s"
                entryDelay={0.4}
                reduced={reduced ?? false}
                showTrendLine
              />
            </div>
        </div>
      </section>
    </>
  )
}

// ── Metric panel ──────────────────────────────────────────────────────────────

interface MetricPanelProps {
  indicatorLabel: string
  kpiTag: string
  sign: string
  number: string
  unit: string
  boldDesc: string
  italicDesc: string
  body: string
  posStyle: React.CSSProperties
  animName: string
  animDelay: string
  entryDelay: number
  reduced: boolean
  showTrendLine: boolean
}

function MetricPanel({
  indicatorLabel, kpiTag, sign, number, unit,
  boldDesc, italicDesc, body,
  posStyle, animName, animDelay, entryDelay, reduced, showTrendLine,
}: MetricPanelProps) {
  return (
    <motion.div
      className="hero-metric-panel"
      // Same initial state on server and client; reduced motion only drops the timing
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? instantTransition : { duration: 0.7, delay: entryDelay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'absolute',
        width: '280px',
        padding: '22px 24px 20px',
        background: 'rgba(23,43,54,0.72)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        border: '1px solid rgba(255,255,255,0.09)',
        borderRadius: '20px',
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.11),inset 0 -1px 0 rgba(0,0,0,0.22),0 24px 60px rgba(0,0,0,0.4)',
        animation: animName !== 'none' ? `${animName} 8s ease-in-out infinite ${animDelay}` : undefined,
        overflow: 'hidden',
        ...posStyle,
      }}
    >
      {/* Hex pattern overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: HEX_PATTERN,
          backgroundSize: '60px 60px',
          opacity: 0.04,
          pointerEvents: 'none',
          borderRadius: '20px',
        }}
      />

      {/* Top label row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '10px',
          position: 'relative',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-jetbrains)',
            fontWeight: 400,
            fontSize: '9px',
            color: 'rgba(255,255,255,0.45)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          {indicatorLabel}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-jetbrains)',
            fontWeight: 400,
            fontSize: '9px',
            color: 'var(--yellow)',
            letterSpacing: '0.1em',
            opacity: 0.8,
          }}
        >
          {kpiTag}
        </span>
      </div>

      {/* Yellow accent line */}
      <div
        style={{
          height: '3px',
          background: 'linear-gradient(90deg,var(--yellow),rgba(255,200,1,0.2))',
          borderRadius: '2px',
          marginBottom: '16px',
          width: '48px',
        }}
      />

      {/* Large number */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '2px',
          lineHeight: 1,
          marginBottom: '10px',
        }}
      >
        {sign && (
          <span
            style={{
              fontFamily: 'var(--font-sora)',
              fontWeight: 700,
              fontSize: '28px',
              color: 'rgba(255,255,255,0.7)',
              marginTop: '12px',
              letterSpacing: '-0.01em',
            }}
          >
            {sign}
          </span>
        )}
        <span
          style={{
            fontFamily: 'var(--font-sora)',
            fontWeight: 700,
            fontSize: '88px',
            color: '#fff',
            letterSpacing: '-0.04em',
            lineHeight: 0.9,
            textShadow: '0 2px 8px rgba(0,0,0,0.4)',
          }}
        >
          {number}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-fraunces)',
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: '32px',
            color: 'var(--yellow)',
            marginTop: '10px',
            letterSpacing: '-0.01em',
          }}
        >
          {unit}
        </span>
      </div>

      {/* Bold italic description */}
      <p
        style={{
          fontFamily: 'var(--font-sora)',
          fontWeight: 700,
          fontSize: '14px',
          color: '#fff',
          marginBottom: '6px',
          lineHeight: 1.2,
          position: 'relative',
        }}
      >
        {boldDesc}{' '}
        <em
          style={{
            fontFamily: 'var(--font-fraunces)',
            fontStyle: 'italic',
            fontWeight: 400,
            color: 'rgba(255,255,255,0.75)',
          }}
        >
          {italicDesc}
        </em>
      </p>

      {/* Body text */}
      <p
        style={{
          fontSize: '11px',
          color: 'rgba(255,255,255,0.45)',
          lineHeight: 1.5,
          position: 'relative',
          marginBottom: showTrendLine ? '16px' : 0,
        }}
      >
        {body}
      </p>

      {/* SVG trend line — panel 2 only */}
      {showTrendLine && (
        <svg
          width="100%"
          height="32"
          viewBox="0 0 232 32"
          fill="none"
          preserveAspectRatio="none"
          style={{ display: 'block', position: 'relative' }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="trendGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFC801" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#FFC801" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFC801" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FFC801" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Area fill */}
          <path
            d="M0 30 C40 28, 80 22, 116 16 C152 10, 192 6, 232 2 L232 32 L0 32 Z"
            fill="url(#trendFill)"
          />
          {/* Line */}
          <path
            d="M0 30 C40 28, 80 22, 116 16 C152 10, 192 6, 232 2"
            stroke="url(#trendGrad)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* End dot */}
          <circle cx="232" cy="2" r="3" fill="#FFC801" opacity="0.9" />
        </svg>
      )}
    </motion.div>
  )
}

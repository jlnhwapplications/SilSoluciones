'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { fadeLeft, fadeRight, fadeUp, scaleUp, staggerContainer, viewport, safeVariants } from '@/src/lib/motion'

type Row = { icon: React.ReactNode; title: string; subtitle: string; metric?: string }

const IconGrid = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
  </svg>
)
const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/>
  </svg>
)
const IconLayers = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
  </svg>
)
const IconTruck = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
)
const IconHome = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/>
  </svg>
)
const IconBarChart = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
)
const IconRoute = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>
  </svg>
)

const BEFORE_ROWS: Row[] = [
  { icon: <IconGrid />, title: 'Depósito desorganizado', subtitle: 'Recorridos largos, picking lento, espacio mal aprovechado', metric: '-18%' },
  { icon: <IconSearch />, title: 'Stock fantasma', subtitle: 'Reconteos semanales · el sistema no coincide con el depósito' },
  { icon: <IconLayers />, title: 'Procesos sin medir', subtitle: 'Decisiones de memoria, sin tablero ni rutina', metric: '0' },
  { icon: <IconTruck />, title: 'Logística reactiva', subtitle: 'Salidas urgentes, rutas improvisadas, costo oculto', metric: '-' },
]

const AFTER_ROWS: Row[] = [
  { icon: <IconHome />, title: 'Layout optimizado por flujo', subtitle: 'Zonificación ABC · ruta de picking · señalética', metric: '+32%' },
  { icon: <IconGrid />, title: 'Control en tiempo real', subtitle: 'Conteo cíclico · conciliación diaria con sistema', metric: '-85%' },
  { icon: <IconBarChart />, title: 'Indicadores accionables', subtitle: 'Tablero semanal, dueño por indicador, alerta temprana', metric: '+12 KPI' },
  { icon: <IconRoute />, title: 'Ruteo inteligente', subtitle: 'Consolidación de cargas · ventanas de entrega' },
]

const vsBadgeInner = (
  <div
    style={{
      width: 44,
      height: 44,
      borderRadius: '50%',
      background: '#172B36',
      border: '1px solid rgba(255,255,255,0.15)',
      boxShadow: '0 0 16px rgba(255,200,1,0.12)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <span
      style={{
        fontFamily: 'var(--font-sora)',
        fontWeight: 700,
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        lineHeight: 1,
      }}
    >
      vs
    </span>
  </div>
)

export default function Problems() {
  const reduced = useReducedMotion()

  return (
    <section
      id="problemas"
      style={{
        background: '#172B36',
        color: '#fff',
        paddingBlock: 'clamp(64px,8vw,96px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Pulsing dot keyframes + mobile footer stack */}
      <style>{`
        @keyframes sil-pulse {
          0%,100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.35); opacity: 0.5; }
        }
        .sil-pulse-dot { animation: sil-pulse 2s ease-in-out infinite; }
        @media (max-width: 767px) {
          .sil-footer-bar { flex-direction: column !important; align-items: flex-start !important; }
          .sil-footer-btns { width: 100%; }
        }
      `}</style>

      {/* Diamond grid texture */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'><path d='M0 20 L20 0 L40 20 L20 40 Z' fill='none' stroke='%23ffffff' stroke-width='0.7'/></svg>")`,
          backgroundSize: '40px 40px',
          opacity: 0.03,
          pointerEvents: 'none',
        }}
      />

      <div className="container-sil" style={{ position: 'relative' }}>

        {/* ── Header ── */}
        <motion.div
          variants={safeVariants(staggerContainer, reduced)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ textAlign: 'center', maxWidth: 760, marginInline: 'auto', marginBottom: 48 }}
        >
          {/* Eyebrow */}
          <motion.div
            variants={safeVariants(fadeUp, reduced)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'var(--yellow)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: 24,
            }}
          >
            <span style={{ background: 'var(--yellow)', height: 1, width: 20, flexShrink: 0 }} aria-hidden="true" />
            Diagnóstico honesto · El antes y el después
          </motion.div>

          {/* H2 */}
          <motion.h2
            variants={safeVariants(fadeUp, reduced)}
            style={{
              fontFamily: 'var(--font-sora)',
              fontWeight: 700,
              fontSize: 'clamp(2.5rem,5vw,4rem)',
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              marginBottom: 20,
            }}
          >
            <span style={{ display: 'block' }}>Lo que ves hoy,</span>
            <span style={{ display: 'block' }}>
              lo que ves{' '}
              <span style={{ color: 'var(--yellow)' }}>en 90 días</span>
            </span>
          </motion.h2>

          {/* Subtext */}
          <motion.p
            variants={safeVariants(fadeUp, reduced)}
            style={{
              fontSize: 'clamp(15px,1.2vw,17px)',
              color: 'rgba(255,255,255,0.7)',
              lineHeight: 1.65,
              maxWidth: 600,
              marginInline: 'auto',
            }}
          >
            El mismo depósito, el mismo equipo, los mismos pedidos. Lo único que cambia es la forma de
            operar, y los números lo muestran.
          </motion.p>
        </motion.div>

        {/* ── Split panels container ── */}
        <div
          className="flex flex-col md:flex-row gap-6 relative"
          style={{ alignItems: 'stretch' }}
        >
          {/* LEFT panel */}
          <motion.div
            variants={safeVariants(fadeLeft, reduced)}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            style={{
              flex: 1,
              background: 'rgba(180,40,40,0.08)',
              borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.06)',
              padding: 'clamp(20px,2.5vw,28px)',
            }}
          >
            {/* Top bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#ff8080',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span aria-hidden="true">●</span> HOY · SIN INTERVENCIÓN
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  background: 'rgba(220,60,60,0.18)',
                  color: '#ff8080',
                  borderRadius: 999,
                  padding: '3px 10px',
                }}
              >
                ESTADO ACTUAL
              </span>
            </div>

            {/* Panel title */}
            <p
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.15rem,2vw,1.4rem)',
                color: '#fff',
                marginBottom: 24,
                lineHeight: 1.25,
              }}
            >
              El depósito que ya{' '}
              <em style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontWeight: 400 }}>
                conocés.
              </em>
            </p>

            {/* Rows */}
            {BEFORE_ROWS.map((row, i) => (
              <div key={row.title}>
                {i > 0 && (
                  <div style={{ borderTop: '1px dashed rgba(255,255,255,0.08)', marginBlock: 12 }} />
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 44 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: 'rgba(220,60,60,0.15)',
                      color: '#ff8080',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {row.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-sora)', fontWeight: 600, fontSize: 14, color: '#fff', display: 'block' }}>
                      {row.title}
                    </span>
                    <span style={{ fontFamily: 'var(--font-inter)', fontSize: 12, color: 'rgba(255,255,255,0.55)', display: 'block', marginTop: 2 }}>
                      {row.subtitle}
                    </span>
                  </div>
                  {row.metric && (
                    <span
                      style={{
                        fontFamily: 'var(--font-sora)',
                        fontWeight: 700,
                        fontSize: 14,
                        color: '#ff8080',
                        marginLeft: 'auto',
                        flexShrink: 0,
                      }}
                    >
                      {row.metric}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* VS badge — desktop (absolute) */}
          <div
            className="hidden md:flex"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%,-50%)',
              zIndex: 10,
            }}
          >
            <motion.div
              variants={safeVariants(scaleUp, reduced)}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              transition={{ delay: 0.3 }}
            >
              {vsBadgeInner}
            </motion.div>
          </div>

          {/* VS badge — mobile (inline between panels) */}
          <div
            className="flex md:hidden justify-center"
            style={{ marginBlock: -10, zIndex: 10, position: 'relative' }}
          >
            <motion.div
              variants={safeVariants(scaleUp, reduced)}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              transition={{ delay: 0.2 }}
            >
              {vsBadgeInner}
            </motion.div>
          </div>

          {/* RIGHT panel */}
          <motion.div
            variants={safeVariants(fadeRight, reduced)}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            style={{
              flex: 1,
              background: 'rgba(255,200,1,0.06)',
              borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.06)',
              padding: 'clamp(20px,2.5vw,28px)',
            }}
          >
            {/* Top bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--yellow)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span aria-hidden="true">●</span> DESPUÉS · CON SIL
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  background: 'var(--yellow)',
                  color: '#102028',
                  borderRadius: 999,
                  padding: '3px 10px',
                  fontWeight: 600,
                }}
              >
                90 DÍAS
              </span>
            </div>

            {/* Panel title */}
            <p
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.15rem,2vw,1.4rem)',
                color: '#fff',
                marginBottom: 24,
                lineHeight: 1.25,
              }}
            >
              El depósito que{' '}
              <em style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontWeight: 400 }}>
                todavía no viste.
              </em>
            </p>

            {/* Rows */}
            {AFTER_ROWS.map((row, i) => (
              <div key={row.title}>
                {i > 0 && (
                  <div style={{ borderTop: '1px dashed rgba(255,255,255,0.08)', marginBlock: 12 }} />
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 44 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: 'rgba(255,200,1,0.12)',
                      color: 'var(--yellow)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {row.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-sora)', fontWeight: 600, fontSize: 14, color: '#fff', display: 'block' }}>
                      {row.title}
                    </span>
                    <span style={{ fontFamily: 'var(--font-inter)', fontSize: 12, color: 'rgba(255,255,255,0.55)', display: 'block', marginTop: 2 }}>
                      {row.subtitle}
                    </span>
                  </div>
                  {row.metric && (
                    <span
                      style={{
                        fontFamily: 'var(--font-sora)',
                        fontWeight: 700,
                        fontSize: 14,
                        color: 'var(--yellow)',
                        marginLeft: 'auto',
                        flexShrink: 0,
                      }}
                    >
                      {row.metric}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Footer bar ── */}
        <motion.div
          className="sil-footer-bar"
          variants={safeVariants(fadeUp, reduced)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{
            marginTop: 2,
            borderRadius: '0 0 16px 16px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderTop: 'none',
            padding: 'clamp(16px,2.5vw,24px) clamp(20px,3vw,36px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          {/* Left text */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span
              className="sil-pulse-dot"
              aria-hidden="true"
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--yellow)',
                flexShrink: 0,
                display: 'inline-block',
              }}
            />
            <span>
              <span style={{ fontFamily: 'var(--font-sora)', fontWeight: 700, fontSize: 15, color: '#fff' }}>
                El mismo equipo. La misma planta.
              </span>
              <span style={{ fontFamily: 'var(--font-inter)', fontWeight: 400, fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>
                {' '}Distintos resultados, porque cambia cómo se opera.
              </span>
            </span>
          </div>

          {/* Right buttons */}
          <div className="sil-footer-btns" style={{ display: 'flex', gap: 12, flexShrink: 0, flexWrap: 'wrap' }}>
            <a
              href="/casos"
              className="btn btn-sm"
              style={{
                background: 'transparent',
                border: '1.5px solid rgba(255,255,255,0.3)',
                color: '#fff',
                minHeight: 44,
              }}
            >
              Ver casos reales
            </a>
            <a href="#contacto" className="btn btn-primary btn-sm">
              Diagnóstico gratuito →
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

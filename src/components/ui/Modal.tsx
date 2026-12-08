'use client'

import { useEffect, useCallback } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { overlayVariants, modalVariants } from '@/src/lib/motion'
import type { Service } from '@/src/types'

// ── Generic Modal shell ───────────────────────────────────────────────────────

interface ModalShellProps {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  label: string
}

export function ModalShell({ open, onClose, children, label }: ModalShellProps) {
  const reduced = useReducedMotion()

  // Close on Escape
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose],
  )

  useEffect(() => {
    if (!open) return
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, handleKey])

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            variants={reduced ? undefined : overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-[800] bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Panel */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className="fixed inset-0 z-[801] flex items-end sm:items-center justify-center p-4 pointer-events-none"
          >
            <motion.div
              key="panel"
              variants={reduced ? undefined : modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ background: 'var(--dark-2)' }}
              className="pointer-events-auto w-full max-w-3xl max-h-[90dvh] rounded-3xl overflow-hidden flex flex-col shadow-2xl"
            >
              {children}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

function DurationChip({ duration }: { duration: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <svg
        width="13"
        height="13"
        viewBox="0 0 13 13"
        fill="none"
        aria-hidden="true"
        style={{ color: 'rgba(255,255,255,0.45)', flexShrink: 0 }}
      >
        <circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" strokeWidth="1.25" />
        <path d="M6.5 3.5v3l2 1.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          color: 'rgba(255,255,255,0.45)',
        }}
      >
        Duración: <span style={{ color: 'var(--yellow)', fontWeight: 500 }}>{duration}</span>
      </span>
    </span>
  )
}

// ── Service Modal ─────────────────────────────────────────────────────────────

function renderModalTitle(title: string) {
  const words = title.split(' ')
  const last = words.pop()!
  return (
    <>
      {words.join(' ')}{' '}
      <em
        style={{
          fontFamily: 'var(--font-fraunces)',
          fontStyle: 'italic',
          fontWeight: 400,
          color: 'var(--yellow)',
        }}
      >
        {last}
      </em>
    </>
  )
}

interface ServiceModalProps {
  service: Service | null
  onClose: () => void
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  const timeline = service?.timeline
  return (
    <ModalShell open={!!service} onClose={onClose} label={service?.title ?? 'Detalle de servicio'}>
      {service && (
        <>
          {/* ── Header ─────────────────────────────────────────── */}
          <div style={{ background: '#172B36' }} className="relative px-6 pt-6 pb-5 pr-16">
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Cerrar"
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                width: '36px',
                height: '36px',
                minWidth: '44px',
                minHeight: '44px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.20)',
                background: 'transparent',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                padding: '4px',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>

            {/* Eyebrow */}
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                color: 'var(--yellow)',
                fontSize: '11px',
                letterSpacing: '0.14em',
                marginBottom: '10px',
              }}
              className="uppercase"
            >
              SERVICIO {service.number} · {service.eyebrow.toUpperCase()}
            </p>

            {/* Title */}
            <h2
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.375rem, 3vw, 1.875rem)',
                lineHeight: 1.1,
                color: '#fff',
                marginBottom: '12px',
                letterSpacing: '-0.02em',
              }}
            >
              {renderModalTitle(service.title)}
            </h2>

            {/* Lead */}
            <p style={{ color: 'rgba(255,255,255,0.70)', fontSize: '15px', lineHeight: 1.65 }}>
              {service.lead}
            </p>
          </div>

          {/* ── Timeline ───────────────────────────────────────── */}
          <div
            style={{
              background: '#1F3946',
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
            className="px-6 py-5 overflow-y-auto flex-1"
          >
            {/* Entregables */}
            <div style={{ marginBottom: timeline ? '24px' : 0 }}>
              <div className="flex items-center justify-between gap-4 mb-3">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    letterSpacing: '0.12em',
                    color: 'rgba(255,255,255,0.45)',
                  }}
                  className="uppercase"
                >
                  ENTREGABLES
                </span>
                {!timeline && service.duration && <DurationChip duration={service.duration} />}
              </div>
              <ul className="flex flex-wrap gap-2">
                {service.deliverables.map((d) => (
                  <li
                    key={d}
                    style={{
                      fontFamily: 'var(--font-sora)',
                      fontWeight: 500,
                      fontSize: '12px',
                      color: '#fff',
                      lineHeight: 1.3,
                      padding: '6px 12px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,200,1,0.35)',
                      background: 'rgba(255,200,1,0.08)',
                    }}
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            {timeline && (
            <>
            {/* Label row */}
            <div className="flex items-center justify-between mb-6">
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  letterSpacing: '0.12em',
                  color: 'rgba(255,255,255,0.45)',
                }}
                className="uppercase"
              >
                RUTA DE IMPLEMENTACIÓN
              </span>
              {service.duration && <DurationChip duration={service.duration} />}
            </div>

            {/* ── Desktop stepper (sm+) ── */}
            <div className="hidden sm:block relative">
              {/* Connecting line */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: 'calc(12.5% + 16px)',
                  right: 'calc(12.5% + 16px)',
                  height: '2px',
                  background: 'rgba(255,255,255,0.15)',
                  zIndex: 0,
                }}
              />
              {/* Yellow segment — step 01 to step 02 start */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: 'calc(12.5% + 16px)',
                  width: 'calc(25% - 8px)',
                  height: '2px',
                  background: 'var(--yellow)',
                  zIndex: 0,
                }}
              />

              <div className="flex">
                {timeline.map((step, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center">
                    {/* Node */}
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: i === 0 ? 'var(--yellow)' : '#1F3946',
                        border: i === 0 ? '2px solid var(--yellow)' : '2px solid rgba(255,255,255,0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        position: 'relative',
                        zIndex: 1,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '10px',
                          fontWeight: 600,
                          color: i === 0 ? '#172B36' : 'rgba(255,255,255,0.45)',
                        }}
                      >
                        {step.stepNumber}
                      </span>
                    </div>

                    {/* Time label */}
                    <p
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9px',
                        letterSpacing: '0.10em',
                        color: 'var(--yellow)',
                        marginTop: '10px',
                        textAlign: 'center',
                      }}
                      className="uppercase"
                    >
                      {step.timeLabel}
                    </p>

                    {/* Step title */}
                    <p
                      style={{
                        fontFamily: 'var(--font-sora)',
                        fontWeight: 600,
                        fontSize: '12px',
                        color: '#fff',
                        marginTop: '4px',
                        textAlign: 'center',
                        lineHeight: 1.3,
                      }}
                    >
                      {step.title}
                    </p>

                    {/* Bullets */}
                    <ul style={{ marginTop: '8px', width: '100%', paddingInline: '8px' }}>
                      {step.bullets.map((b, j) => (
                        <li
                          key={j}
                          style={{
                            fontSize: '11px',
                            color: 'rgba(255,255,255,0.52)',
                            lineHeight: 1.5,
                            paddingBottom: '3px',
                            textAlign: 'center',
                          }}
                        >
                          — {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Mobile stepper (< sm) ── */}
            <div className="flex flex-col sm:hidden gap-0">
              {timeline.map((step, i) => (
                <div key={i} className="flex gap-3">
                  {/* Left: node + vertical line */}
                  <div className="flex flex-col items-center" style={{ flexShrink: 0, width: '28px' }}>
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: i === 0 ? 'var(--yellow)' : 'transparent',
                        border: i === 0 ? '2px solid var(--yellow)' : '2px solid rgba(255,255,255,0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '9px',
                          fontWeight: 600,
                          color: i === 0 ? '#172B36' : 'rgba(255,255,255,0.45)',
                        }}
                      >
                        {step.stepNumber}
                      </span>
                    </div>
                    {i < timeline.length - 1 && (
                      <div
                        style={{
                          width: '2px',
                          flex: 1,
                          minHeight: '24px',
                          background: i === 0 ? 'var(--yellow)' : 'rgba(255,255,255,0.15)',
                          marginTop: '2px',
                          marginBottom: '2px',
                        }}
                      />
                    )}
                  </div>

                  {/* Right: content */}
                  <div style={{ paddingBottom: i < timeline.length - 1 ? '16px' : '0', flex: 1 }}>
                    <p
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9px',
                        letterSpacing: '0.10em',
                        color: 'var(--yellow)',
                        marginBottom: '2px',
                      }}
                      className="uppercase"
                    >
                      {step.timeLabel}
                    </p>
                    <p
                      style={{
                        fontFamily: 'var(--font-sora)',
                        fontWeight: 600,
                        fontSize: '13px',
                        color: '#fff',
                        marginBottom: '6px',
                      }}
                    >
                      {step.title}
                    </p>
                    <ul className="space-y-1">
                      {step.bullets.map((b, j) => (
                        <li
                          key={j}
                          style={{ fontSize: '12px', color: 'rgba(255,255,255,0.52)', lineHeight: 1.5 }}
                        >
                          — {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            </>
            )}
          </div>

          {/* ── Footer ─────────────────────────────────────────── */}
          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.08)',
              background: '#172B36',
            }}
            className="px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            {/* Left: pulsing dot + next start */}
            <div className="flex items-center gap-3">
              <span style={{ position: 'relative', width: '8px', height: '8px', flexShrink: 0 }}>
                <span
                  className="animate-ping"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '50%',
                    background: '#4ade80',
                    opacity: 0.6,
                  }}
                />
                <span
                  style={{
                    position: 'relative',
                    display: 'block',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#22c55e',
                  }}
                />
              </span>
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#fff',
                    lineHeight: 1.3,
                  }}
                >
                  Consultá por un diagnóstico inicial
                </p>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.3 }}>
                  Diagnóstico inicial gratuito · sin compromiso
                </p>
              </div>
            </div>

            {/* Right: two buttons */}
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={onClose}
                className="btn btn-sm"
                style={{
                  border: '1.5px solid rgba(255,255,255,0.55)',
                  color: '#fff',
                  background: 'transparent',
                }}
              >
                Ver otros servicios
              </button>
              <a
                href={`https://wa.me/543364688954?text=${encodeURIComponent('Hola, quiero reservar un diagnóstico inicial gratuito.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Reservar diagnóstico →
              </a>
            </div>
          </div>
        </>
      )}
    </ModalShell>
  )
}

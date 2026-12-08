'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, staggerContainer, viewport } from '@/src/lib/motion'
import { ServiceModal } from '@/src/components/ui/Modal'
import { services } from '@/src/lib/services-data'
import type { Service, ServiceId } from '@/src/types'

// ── Icons, keyed by service id (never by position) ───────────────────────────
const SERVICE_ICONS: Record<ServiceId, React.ReactNode> = {
  'control-stock': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
    </svg>
  ),
  'diseno-depositos': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M9 11h.01M15 11h.01" />
    </svg>
  ),
  'kpi-indicadores': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M3 3v18h18M7 16V9m5 7V5m5 11v-7" />
    </svg>
  ),
  'estructuras-procesos': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'planificacion-logistica': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="6" cy="19" r="2" /><circle cx="18" cy="19" r="2" />
      <path d="M2 13h13l3-7h3v13h-5M2 13V7h13" />
    </svg>
  ),
  'implementacion-5s': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 12l3 3 5-6" />
    </svg>
  ),
  patentamiento: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5" /><path d="M14 3l5 5h-5V3z" />
      <path d="M8 9h3M8 13h6" /><circle cx="17" cy="16" r="3" /><path d="M15.5 18.6 15 22l2-1 2 1-.5-3.4" />
    </svg>
  ),
}

// Layout for an odd last row, derived from the data so no count is hardcoded.
const COUNT = services.length
const centerLastOnMd = COUNT % 2 === 1
const centerLastOnLg = COUNT % 3 === 1

function placementClass(index: number): string {
  if (index !== COUNT - 1) return ''
  const classes: string[] = []
  if (centerLastOnMd) classes.push('md:col-span-2 md:justify-self-center md:w-[calc(50%-12px)]')
  if (centerLastOnLg) classes.push('lg:col-span-1 lg:col-start-2 lg:w-auto lg:justify-self-stretch')
  else if (centerLastOnMd) classes.push('lg:col-span-1 lg:w-auto lg:justify-self-stretch')
  return classes.join(' ')
}

// ── Main component ────────────────────────────────────────────────────────────

export default function Services() {
  const reduced = useReducedMotion()
  const [activeId, setActiveId] = useState<ServiceId | null>(null)
  const activeService = services.find((s) => s.id === activeId) ?? null

  return (
    <>
      <style>{`
        .svc-card {
          transition: box-shadow 0.25s var(--ease), border-color 0.25s var(--ease);
        }
        .svc-card:hover {
          box-shadow: 0 12px 32px rgba(10,20,25,0.10);
          border-color: rgba(17,76,90,0.22);
        }
        .svc-card:has(.svc-card-link:focus-visible) {
          box-shadow: 0 0 0 2px #FFC801, 0 0 0 4px #172B36;
        }
        .svc-card-link:focus-visible { box-shadow: none; }
        .svc-card-link::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 16px;
        }
      `}</style>

      <section
        id="servicios"
        style={{ paddingBlock: 'clamp(64px,8vw,96px)', background: 'var(--light)' }}
      >
        <div className="container-sil">
          {/* ── Header ── */}
          <motion.div
            variants={reduced ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            style={{ maxWidth: '680px', marginBottom: '48px' }}
          >
            <motion.div
              variants={reduced ? undefined : fadeUp}
              style={{
                fontFamily: 'var(--font-jetbrains)',
                fontSize: '11px',
                color: 'var(--petrol)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <span style={{ width: '20px', height: '1px', background: 'var(--petrol)', flexShrink: 0 }} aria-hidden="true" />
              Nuestros servicios
            </motion.div>

            <motion.h2
              variants={reduced ? undefined : fadeUp}
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.75rem,3.2vw,2.5rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.025em',
                color: 'var(--dark)',
                marginBottom: '16px',
              }}
            >
              Un mix de servicios pensados en{' '}
              <em style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontWeight: 400, color: 'var(--petrol)' }}>
                tu operación
              </em>
              .
            </motion.h2>

            <motion.p
              variants={reduced ? undefined : fadeUp}
              style={{ fontSize: 'clamp(14px,1.1vw,16px)', color: 'var(--ink-soft)', lineHeight: 1.6 }}
            >
              No creemos en soluciones estándar. Cada empresa tiene su nivel de madurez operativa, su
              volumen y sus desafíos. Trabajamos con vos desde donde estás.
            </motion.p>
          </motion.div>

          {/* ── Card grid ── */}
          <motion.div
            variants={reduced ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                variants={reduced ? undefined : fadeUp}
                className={`flex ${placementClass(i)}`}
              >
                <ServiceCard service={service} onOpen={() => setActiveId(service.id)} />
              </motion.div>
            ))}
          </motion.div>

          {/* ── CTA row ── */}
          <div className="flex flex-wrap gap-3 justify-center" style={{ marginTop: '48px' }}>
            <Link href="/servicios" className="btn btn-secondary">
              Ver todos los servicios
            </Link>
            <a
              href="https://wa.me/543364688954"
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar diagnóstico →
            </a>
          </div>
        </div>
      </section>

      <ServiceModal service={activeService} onClose={() => setActiveId(null)} />
    </>
  )
}

// ── ServiceCard ───────────────────────────────────────────────────────────────

function ServiceCard({ service, onOpen }: { service: Service; onOpen: () => void }) {
  return (
    <article
      className="svc-card"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        background: '#fff',
        border: '1px solid var(--line)',
        borderRadius: '16px',
        padding: '28px 24px 24px',
        overflow: 'hidden',
      }}
    >
      {/* Yellow top bar */}
      <span
        aria-hidden="true"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'var(--yellow)' }}
      />

      {/* Icon + number */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: 'var(--dark)',
            color: 'var(--yellow)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <span style={{ width: '22px', height: '22px', display: 'block' }}>{SERVICE_ICONS[service.id]}</span>
        </div>
        <span
          aria-hidden="true"
          style={{ fontFamily: 'var(--font-jetbrains)', fontSize: '12px', color: 'var(--ink-soft)', letterSpacing: '0.08em' }}
        >
          {service.number}
        </span>
      </div>

      {/* Category */}
      <p
        style={{
          fontFamily: 'var(--font-jetbrains)',
          fontSize: '11px',
          color: 'var(--petrol)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: '8px',
        }}
      >
        {service.eyebrow}
      </p>

      {/* Title — the button's ::after makes the whole card clickable */}
      <h3
        style={{
          fontFamily: 'var(--font-sora)',
          fontWeight: 700,
          fontSize: '18px',
          lineHeight: 1.25,
          letterSpacing: '-0.015em',
          color: 'var(--dark)',
          marginBottom: '10px',
        }}
      >
        <button
          type="button"
          className="svc-card-link"
          onClick={onOpen}
          aria-haspopup="dialog"
          style={{
            minHeight: '44px',
            display: 'flex',
            alignItems: 'center',
            textAlign: 'left',
            font: 'inherit',
            color: 'inherit',
            letterSpacing: 'inherit',
          }}
        >
          {service.title}
        </button>
      </h3>

      {/* Description */}
      <p style={{ fontSize: '14px', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: '20px' }}>
        {service.description}
      </p>

      {/* Entregables */}
      <p
        style={{
          fontFamily: 'var(--font-jetbrains)',
          fontSize: '10px',
          color: 'var(--ink-soft)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: '10px',
        }}
      >
        Entregables
      </p>
      <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '24px' }}>
        {service.deliverables.map((d) => (
          <li
            key={d}
            style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13px', color: 'var(--ink)', lineHeight: 1.45 }}
          >
            <span
              aria-hidden="true"
              style={{ width: '6px', height: '6px', background: 'var(--petrol)', borderRadius: '1px', marginTop: '7px', flexShrink: 0 }}
            />
            {d}
          </li>
        ))}
      </ul>

      {/* Bottom slot — pinned so card bottoms align across a row */}
      <div style={{ marginTop: 'auto' }}>
        {service.metric && (
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '8px',
              paddingTop: '16px',
              marginBottom: '16px',
              borderTop: '1px dashed rgba(17,43,54,0.14)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: '28px',
                letterSpacing: '-0.03em',
                color: 'var(--dark)',
                lineHeight: 1,
              }}
            >
              {service.metric.value}
            </span>
            <span style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.3 }}>{service.metric.label}</span>
          </div>
        )}
        <span
          aria-hidden="true"
          style={{ fontFamily: 'var(--font-sora)', fontWeight: 600, fontSize: '13px', color: 'var(--petrol)' }}
        >
          Conocer más →
        </span>
      </div>
    </article>
  )
}

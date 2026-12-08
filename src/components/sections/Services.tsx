'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { fadeUp, staggerContainer, viewport, ease } from '@/src/lib/motion'
import { ServiceModal } from '@/src/components/ui/Modal'
import { services } from '@/src/lib/services-data'
import type { Service } from '@/src/types'

// ── Icons (same SVGs as original, indexed 0–5) ───────────────────────────────
const SERVICE_ICONS = [
  // 0 — Control y orden de stock
  <svg key="00" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
  </svg>,
  // 1 — Diseño de depósitos y naves
  <svg key="01" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M9 11h.01M15 11h.01" />
  </svg>,
  // 2 — Planificación logística
  <svg key="02" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="6" cy="19" r="2" /><circle cx="18" cy="19" r="2" />
    <path d="M2 13h13l3-7h3v13h-5M2 13V7h13" />
  </svg>,
  // 3 — Definición de KPIs
  <svg key="03" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M3 3v18h18M7 16V9m5 7V5m5 11v-7" />
  </svg>,
  // 4 — Estructuras y procesos
  <svg key="04" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>,
  // 5 — Implementación 5S
  <svg key="05" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 12l3 3 5-6" />
  </svg>,
]

type StageKey = 'arrancando' | 'optimizando' | 'escalando'

interface StageService {
  iconIdx: number
  serviceId: string
  title: string
  sub: string
}

interface StageData {
  key: StageKey
  step: string
  label: string
  title: string
  desc: string
  services: [StageService, StageService]
  footer: { path: string; detail: string }
  progressPct: number
}

const STAGES: StageData[] = [
  {
    key: 'arrancando',
    step: '01',
    label: 'ETAPA 01 · 2-4 SEM',
    title: 'Fundación',
    desc: 'Poner orden visible. Que el depósito y los datos no se contradigan más entre sí.',
    services: [
      { iconIdx: 0, serviceId: 'gestion-inventarios', title: 'Control y orden de stock', sub: 'Control físico y digital de inventario' },
      { iconIdx: 5, serviceId: 'metodologia-5s', title: 'Implementación 5S', sub: 'Orden y limpieza operativa sostenida' },
    ],
    footer: {
      path: 'Control de stock → 5S',
      detail: '2 servicios · 4-8 semanas · 1 diagnóstico gratuito para validar el orden',
    },
    progressPct: 16.7,
  },
  {
    key: 'optimizando',
    step: '02',
    label: 'ETAPA 02 · 4-8 SEM',
    title: 'Optimización',
    desc: 'Cuando hay orden, conviene rediseñar el flujo y empezar a medir lo que importa.',
    services: [
      { iconIdx: 1, serviceId: 'logistica-interna', title: 'Diseño de depósitos y naves', sub: 'Layouts industriales sin cuellos de botella' },
      { iconIdx: 3, serviceId: 'kpis-tableros', title: 'Definición de KPIs', sub: 'Tableros operativos accionables' },
    ],
    footer: {
      path: 'Diseño de layout → KPIs',
      detail: '2 servicios · 7-13 semanas · 1 diagnóstico gratuito para validar el orden',
    },
    progressPct: 50,
  },
  {
    key: 'escalando',
    step: '03',
    label: 'ETAPA 03 · 6-12 SEM',
    title: 'Escala',
    desc: 'Cuando los indicadores se sostienen, llega el momento de procesos y logística avanzada.',
    services: [
      { iconIdx: 4, serviceId: 'mejora-procesos', title: 'Estructuras y procesos', sub: 'Roles claros y procedimientos documentados' },
      { iconIdx: 2, serviceId: 'capacitacion', title: 'Planificación logística', sub: 'Ruteo y despacho para reducir costo por entrega' },
    ],
    footer: {
      path: 'Estructuras → Logística',
      detail: '2 servicios · 10-20 semanas · 1 diagnóstico gratuito para validar el orden',
    },
    progressPct: 83.3,
  },
]

// ── Main component ────────────────────────────────────────────────────────────

export default function Services() {
  const reduced = useReducedMotion()
  const [stage, setStage] = useState<StageKey>('optimizando')
  const [activeService, setActiveService] = useState<Service | null>(null)

  const activeStage = STAGES.find((s) => s.key === stage)!

  function openService(serviceId: string) {
    const svc = services.find((s) => s.id === serviceId) ?? null
    setActiveService(svc)
  }

  return (
    <>
      <style>{`
        @media (max-width: 767px) {
          .svc-progress { display: none !important; }
          .svc-header-row { flex-direction: column !important; align-items: flex-start !important; gap: 24px !important; }
          .svc-selector { width: 100%; border-radius: 12px !important; }
          .svc-selector button { flex: 1; }
          .svc-columns { grid-template-columns: 1fr !important; }
          .svc-col-cards[data-active="false"] { display: none; }
          .svc-col-expand[data-active="false"] { display: flex !important; }
          .svc-col-expand[data-active="true"] { display: none !important; }
          .svc-footer-inner { flex-direction: column !important; align-items: flex-start !important; }
        }
      `}</style>

      <section
        id="servicios"
        style={{ paddingBlock: 'clamp(64px,8vw,96px)', background: 'var(--light)' }}
      >
        <div className="container-sil">

          {/* ── Header row ── */}
          <div
            className="svc-header-row"
            style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '32px', marginBottom: '40px' }}
          >
            <motion.div
              variants={reduced ? undefined : staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              style={{ maxWidth: '600px' }}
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
                Nuestros servicios · El recorrido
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
                } as React.CSSProperties}
              >
                Empezamos donde está tu{' '}
                <em style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontWeight: 400, color: 'var(--petrol)' }}>
                  operación hoy.
                </em>
              </motion.h2>

              <motion.p
                variants={reduced ? undefined : fadeUp}
                style={{ fontSize: 'clamp(14px,1.1vw,16px)', color: 'var(--ink-soft)', lineHeight: 1.6 }}
              >
                Los 6 servicios no son un menú: son un recorrido. Decinos en qué etapa estás y te
                mostramos las dos intervenciones que más mueven el indicador desde ahí.
              </motion.p>
            </motion.div>

            <StageSelector stage={stage} setStage={setStage} />
          </div>

          {/* ── Progress bar ── */}
          <div className="svc-progress">
            <ProgressBar activeStage={activeStage} reduced={reduced ?? false} />
          </div>

          {/* ── 3-column stage layout ── */}
          <div
            className="svc-columns"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '24px',
              marginTop: '40px',
            }}
          >
            {STAGES.map((s) => (
              <StageColumn
                key={s.key}
                stageData={s}
                isActive={stage === s.key}
                reduced={reduced ?? false}
                onSelect={() => setStage(s.key)}
                onOpenService={openService}
              />
            ))}
          </div>
        </div>

        {/* ── Footer bar ── */}
        <FooterBar activeStage={activeStage} reduced={reduced ?? false} />
      </section>

      <ServiceModal service={activeService} onClose={() => setActiveService(null)} />
    </>
  )
}

// ── StageSelector ─────────────────────────────────────────────────────────────

function StageSelector({
  stage,
  setStage,
}: {
  stage: StageKey
  setStage: (s: StageKey) => void
}) {
  const labels: { key: StageKey; label: string }[] = [
    { key: 'arrancando', label: 'Arrancando' },
    { key: 'optimizando', label: 'Optimizando' },
    { key: 'escalando', label: 'Escalando' },
  ]

  return (
    <div style={{ flexShrink: 0 }}>
      <div
        style={{
          fontFamily: 'var(--font-jetbrains)',
          fontSize: '11px',
          color: 'var(--ink-soft)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: '10px',
        }}
      >
        ¿Dónde estás?
      </div>
      <div
        className="svc-selector"
        style={{
          display: 'inline-flex',
          gap: '4px',
          border: '1px solid var(--line)',
          borderRadius: '999px',
          padding: '4px',
          background: '#fff',
        }}
      >
        {labels.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setStage(key)}
            aria-pressed={stage === key}
            style={{
              minHeight: '44px',
              padding: '10px 20px',
              borderRadius: '999px',
              fontFamily: 'var(--font-sora)',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer',
              border: 'none',
              transition: 'background 0.2s var(--ease), color 0.2s var(--ease)',
              background: stage === key ? 'var(--dark)' : 'transparent',
              color: stage === key ? '#fff' : 'var(--ink-soft)',
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── ProgressBar ───────────────────────────────────────────────────────────────

function ProgressBar({ activeStage, reduced }: { activeStage: StageData; reduced: boolean }) {
  const pct = activeStage.progressPct

  return (
    <div style={{ position: 'relative', height: '2px', background: 'var(--line)', marginBlock: '0 0' }}>
      {/* Yellow fill */}
      {reduced ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: '100%',
            width: `${pct}%`,
            background: 'var(--yellow)',
          }}
        />
      ) : (
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease }}
          style={{ position: 'absolute', left: 0, top: 0, height: '100%', background: 'var(--yellow)' }}
        />
      )}

      {/* Dot + tooltip */}
      {reduced ? (
        <div style={{ position: 'absolute', top: '50%', left: `${pct}%`, transform: 'translate(-50%, -50%)' }}>
          <DotTooltip />
        </div>
      ) : (
        <motion.div
          animate={{ left: `${pct}%` }}
          transition={{ duration: 0.5, ease }}
          style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)' }}
        >
          <DotTooltip />
        </motion.div>
      )}
    </div>
  )
}

function DotTooltip() {
  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Tooltip pill */}
      <div
        style={{
          position: 'absolute',
          bottom: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          whiteSpace: 'nowrap',
          background: 'var(--yellow)',
          color: '#102028',
          fontFamily: 'var(--font-jetbrains)',
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.08em',
          padding: '3px 8px',
          borderRadius: '999px',
        }}
        aria-hidden="true"
      >
        ● ESTÁS ACÁ
      </div>
      {/* Dot */}
      <div
        style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          background: 'var(--yellow)',
          border: '2px solid #fff',
          boxShadow: '0 0 0 2px var(--yellow)',
          flexShrink: 0,
        }}
      />
    </div>
  )
}

// ── StageColumn ───────────────────────────────────────────────────────────────

interface StageColumnProps {
  stageData: StageData
  isActive: boolean
  reduced: boolean
  onSelect: () => void
  onOpenService: (serviceId: string) => void
}

function StageColumn({ stageData, isActive, reduced, onSelect, onOpenService }: StageColumnProps) {
  const { step, label, title, desc, services: stageServices } = stageData

  return (
    <div
      style={{
        transition: 'opacity 0.3s var(--ease)',
        opacity: isActive ? 1 : 0.45,
      }}
    >
      {/* Step header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: isActive ? 'var(--yellow)' : 'var(--surface)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'background 0.3s var(--ease)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-jetbrains)',
              fontSize: '11px',
              fontWeight: 500,
              color: isActive ? '#102028' : 'var(--ink-soft)',
            }}
          >
            {step}
          </span>
        </div>
        <span
          style={{
            fontFamily: 'var(--font-jetbrains)',
            fontSize: '10px',
            color: 'var(--ink-soft)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </span>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'var(--font-sora)',
          fontWeight: 700,
          fontSize: '20px',
          color: 'var(--dark)',
          marginBottom: '8px',
          letterSpacing: '-0.015em',
        }}
      >
        {title}
      </h3>

      {/* Desc */}
      <p
        style={{
          fontSize: '13px',
          color: 'var(--ink-soft)',
          lineHeight: 1.55,
          marginBottom: '20px',
        }}
      >
        {desc}
      </p>

      {/* Cards — hidden on mobile when inactive */}
      <div
        className="svc-col-cards"
        data-active={isActive ? 'true' : 'false'}
        style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        {stageServices.map((svc, i) => (
          <ServiceMiniCard
            key={i}
            icon={SERVICE_ICONS[svc.iconIdx]}
            title={svc.title}
            sub={svc.sub}
            isActive={isActive}
            reduced={reduced}
            onOpen={() => onOpenService(svc.serviceId)}
          />
        ))}
      </div>

      {/* Mobile expand button — shown only when column is inactive on mobile */}
      <button
        className="svc-col-expand"
        data-active={isActive ? 'true' : 'false'}
        onClick={onSelect}
        style={{
          display: 'none',
          alignItems: 'center',
          gap: '6px',
          minHeight: '44px',
          marginTop: '8px',
          fontFamily: 'var(--font-sora)',
          fontWeight: 600,
          fontSize: '13px',
          color: 'var(--petrol)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '0',
        }}
        aria-label={`Ver servicios de la etapa ${title}`}
      >
        Ver servicios de esta etapa →
      </button>
    </div>
  )
}

// ── ServiceMiniCard ───────────────────────────────────────────────────────────

interface ServiceMiniCardProps {
  icon: React.ReactNode
  title: string
  sub: string
  isActive: boolean
  reduced: boolean
  onOpen: () => void
}

function ServiceMiniCard({ icon, title, sub, isActive, reduced, onOpen }: ServiceMiniCardProps) {
  return (
    <motion.div
      role="button"
      tabIndex={isActive ? 0 : -1}
      aria-label={`Ver detalles de ${title}`}
      onClick={isActive ? onOpen : undefined}
      onKeyDown={isActive ? (e) => (e.key === 'Enter' || e.key === ' ') && onOpen() : undefined}
      whileHover={isActive && !reduced ? { boxShadow: '0 8px 24px rgba(10,20,25,0.10)' } : undefined}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        background: '#fff',
        border: '1px solid var(--line)',
        borderRadius: '12px',
        padding: '14px 16px',
        opacity: isActive ? 1 : 0.38,
        pointerEvents: isActive ? 'auto' : 'none',
        cursor: isActive ? 'pointer' : 'default',
        transition: 'opacity 0.3s var(--ease)',
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          background: 'var(--surface)',
          color: 'var(--petrol)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <span style={{ width: '20px', height: '20px', display: 'block' }}>{icon}</span>
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: 'var(--font-sora)',
            fontWeight: 600,
            fontSize: '13px',
            color: 'var(--dark)',
            lineHeight: 1.3,
            marginBottom: '2px',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: '12px',
            color: 'var(--ink-soft)',
            lineHeight: 1.4,
          }}
        >
          {sub}
        </div>
      </div>

      {/* Arrow */}
      <span
        style={{
          color: 'var(--petrol)',
          fontSize: '14px',
          flexShrink: 0,
          transition: 'transform 0.2s var(--ease)',
        }}
        aria-hidden="true"
      >
        →
      </span>
    </motion.div>
  )
}

// ── FooterBar ─────────────────────────────────────────────────────────────────

function FooterBar({ activeStage, reduced }: { activeStage: StageData; reduced: boolean }) {
  const stageLabels: Record<StageKey, string> = {
    arrancando: 'Arrancando',
    optimizando: 'Optimizando',
    escalando: 'Escalando',
  }

  return (
    <div style={{ background: 'var(--dark)', padding: '20px 0', marginTop: '48px' }}>
      <div
        className="container-sil svc-footer-inner"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          flexWrap: 'wrap',
        }}
      >
        {/* Reactive text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.key}
            variants={reduced ? undefined : {
              hidden: { opacity: 0, y: 8 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
              exit: { opacity: 0, y: -6, transition: { duration: 0.2 } },
            }}
            initial={reduced ? undefined : 'hidden'}
            animate={reduced ? undefined : 'visible'}
            exit={reduced ? undefined : 'exit'}
          >
            <p
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 600,
                fontSize: '15px',
                color: '#fff',
                marginBottom: '4px',
                lineHeight: 1.3,
              }}
            >
              Recorrido sugerido para {stageLabels[activeStage.key]}:{' '}
              {activeStage.footer.path}
            </p>
            <p
              style={{
                fontSize: '13px',
                color: 'rgba(255,255,255,0.55)',
                lineHeight: 1.4,
              }}
            >
              {activeStage.footer.detail}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '12px', flexShrink: 0, flexWrap: 'wrap' }}>
          <Link
            href="/servicios"
            className="btn btn-secondary"
            style={{
              color: '#fff',
              boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.55)',
            }}
          >
            Ver los 6 servicios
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
    </div>
  )
}

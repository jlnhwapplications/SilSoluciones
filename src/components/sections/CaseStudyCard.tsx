import Link from 'next/link'
import { LogoTile } from '@/src/components/sections/ClientLogos'
import { getServiceBySlug } from '@/src/lib/services-data'
import type { CaseMetric, CaseStudy } from '@/src/types'

// Server component — hover states live in globals.css (.client-logo-tile, .case-service-pill).

const NUMBER_SIZE = 'clamp(40px,4.6vw,56px)'

// ── Value splitting: '+80%' → sign '+', number '80', unit '%' ────────────────
interface ValueParts {
  sign: string
  number: string
  unit: string
}

function splitValue(value: string): ValueParts {
  const match = /^([+−]?)([\d.,]+)(\D*)$/.exec(value)
  if (!match) return { sign: '', number: value, unit: '' }
  return { sign: match[1], number: match[2], unit: match[3] }
}

function MetricValue({ value, muted = false }: { value: string; muted?: boolean }) {
  const { sign, number, unit } = splitValue(value)
  const size = muted ? '28px' : NUMBER_SIZE
  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: '1px', lineHeight: 1 }}>
      {sign && (
        <span
          style={{
            fontFamily: 'var(--font-sora)',
            fontWeight: 700,
            fontSize: muted ? '20px' : 'clamp(26px,2.6vw,32px)',
            color: muted ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.75)',
            marginRight: '2px',
          }}
        >
          {sign}
        </span>
      )}
      <span
        style={{
          fontFamily: 'var(--font-sora)',
          fontWeight: 700,
          fontSize: size,
          letterSpacing: '-0.04em',
          color: muted ? 'rgba(255,255,255,0.45)' : '#fff',
          textShadow: muted ? undefined : '0 2px 8px rgba(0,0,0,0.4)',
        }}
      >
        {number}
      </span>
      {unit && (
        <span
          style={{
            fontFamily: 'var(--font-fraunces)',
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: muted ? '18px' : 'clamp(22px,2.2vw,28px)',
            color: muted ? 'rgba(255,255,255,0.45)' : 'var(--yellow)',
          }}
        >
          {unit}
        </span>
      )}
    </span>
  )
}

// ── Trend glyph — same yellow trend-line language as the Hero panel ──────────
// Both directions are improvements (more capacity / less time, less waste), so both are yellow.
function TrendGlyph({ direction }: { direction: 'up' | 'down' }) {
  const d = direction === 'up' ? 'M3 25 C13 23, 21 16, 37 5' : 'M3 5 C13 7, 21 14, 37 25'
  const head = direction === 'up' ? 'M29 4.5 L37 5 L35.5 12.5' : 'M29 25.5 L37 25 L35.5 17.5'
  return (
    <svg width="40" height="30" viewBox="0 0 40 30" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d={d} stroke="#FFC801" strokeWidth="2.2" strokeLinecap="round" />
      <path d={head} stroke="#FFC801" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MetricCaption({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontFamily: 'var(--font-jetbrains)',
        fontSize: '11px',
        color: 'rgba(255,255,255,0.62)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        lineHeight: 1.5,
        marginTop: '12px',
      }}
    >
      {children}
    </p>
  )
}

// ── Metric renderer — four shapes ─────────────────────────────────────────────
function CaseMetricView({ metric }: { metric: CaseMetric }) {
  switch (metric.kind) {
    case 'delta':
      return (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <MetricValue value={metric.value} />
            <TrendGlyph direction={metric.direction} />
          </div>
          <MetricCaption>{metric.label}</MetricCaption>
        </div>
      )
    case 'absolute':
      return (
        <div>
          <MetricValue value={metric.value} />
          <MetricCaption>{metric.label}</MetricCaption>
        </div>
      )
    case 'beforeAfter':
      return (
        <div>
          <span className="sr-only">
            De {metric.before} a {metric.after}
          </span>
          <div aria-hidden="true" style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
            <MetricValue value={metric.before} muted />
            <span
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 600,
                fontSize: '24px',
                color: 'var(--yellow)',
                lineHeight: 1,
              }}
            >
              →
            </span>
            <MetricValue value={metric.after} />
          </div>
          <MetricCaption>{metric.label}</MetricCaption>
        </div>
      )
  }
}

// ── Check icon ────────────────────────────────────────────────────────────────
function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--petrol)"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0, marginTop: '2px' }}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

const monoLabel: React.CSSProperties = {
  fontFamily: 'var(--font-jetbrains)',
  fontSize: '10px',
  color: 'var(--ink-soft)',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  marginBottom: '12px',
}

// ── Card ──────────────────────────────────────────────────────────────────────
export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  const titleId = `caso-${study.id}`
  const related = study.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => s !== undefined)

  return (
    <article
      aria-labelledby={titleId}
      style={{
        position: 'relative',
        background: '#fff',
        border: '1px solid var(--line)',
        borderRadius: '16px',
        padding: 'clamp(24px,3.5vw,40px)',
        overflow: 'hidden',
      }}
    >
      <span
        aria-hidden="true"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'var(--yellow)' }}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        {/* Left: identity + deliverables */}
        <div>
          <LogoTile logo={study.logo} name={study.company} size="card" />

          <h2
            id={titleId}
            style={{
              fontFamily: 'var(--font-sora)',
              fontWeight: 700,
              fontSize: 'clamp(1.5rem,2.4vw,1.875rem)',
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              color: 'var(--dark)',
              marginTop: '24px',
              marginBottom: '24px',
            }}
          >
            {study.company}
          </h2>

          <p style={monoLabel}>Qué hicimos</p>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {study.deliverables.map((d) => (
              <li
                key={d}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '15px', color: 'var(--ink)', lineHeight: 1.5 }}
              >
                <CheckIcon />
                {d}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: results */}
        <div
          style={{
            position: 'relative',
            background: 'var(--dark)',
            borderRadius: '16px',
            padding: 'clamp(24px,3vw,32px)',
            overflow: 'hidden',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 90% 0%,rgba(255,200,1,0.10),transparent 60%)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'relative' }}>
            <p
              style={{
                fontFamily: 'var(--font-jetbrains)',
                fontSize: '10px',
                color: 'var(--yellow)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Resultados
            </p>
            <div
              aria-hidden="true"
              style={{
                height: '3px',
                width: '48px',
                borderRadius: '2px',
                background: 'linear-gradient(90deg,var(--yellow),rgba(255,200,1,0.2))',
                marginBottom: '24px',
              }}
            />
            <ul style={{ display: 'flex', flexDirection: 'column' }}>
              {study.metrics.map((m, i) => (
                <li
                  key={m.label}
                  style={{
                    paddingTop: i === 0 ? 0 : '24px',
                    marginTop: i === 0 ? 0 : '24px',
                    borderTop: i === 0 ? 'none' : '1px dashed rgba(255,255,255,0.14)',
                  }}
                >
                  <CaseMetricView metric={m} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px dashed rgba(17,43,54,0.14)' }}>
          <p style={monoLabel}>Servicios aplicados</p>
          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {related.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="case-service-pill">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  )
}

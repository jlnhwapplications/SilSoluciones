import { faqs } from '@/src/lib/faq-data'

// Server component: native <details> accordion, no client JS.
export default function FAQ() {
  return (
    <section
      id="preguntas-frecuentes"
      style={{ background: 'var(--light)', paddingBlock: 'clamp(64px,8vw,96px)' }}
    >
      <style>{`
        .faq-item summary { list-style: none; }
        .faq-item summary::-webkit-details-marker { display: none; }
        .faq-item .faq-icon { transition: transform 0.25s var(--ease); }
        .faq-item[open] .faq-icon { transform: rotate(45deg); }
        @media (prefers-reduced-motion: reduce) {
          .faq-item .faq-icon { transition: none; }
        }
      `}</style>

      <div className="container-sil" style={{ maxWidth: '860px' }}>
        <div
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
          Preguntas frecuentes
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-sora)',
            fontWeight: 700,
            fontSize: 'clamp(1.75rem,3.2vw,2.5rem)',
            lineHeight: 1.08,
            letterSpacing: '-0.025em',
            color: 'var(--dark)',
            marginBottom: '32px',
          }}
        >
          Lo que nos preguntan{' '}
          <em style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontWeight: 400, color: 'var(--petrol)' }}>
            antes de empezar.
          </em>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((f) => (
            <details
              key={f.question}
              className="faq-item"
              style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: '14px' }}
            >
              <summary
                style={{
                  minHeight: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  padding: '18px 22px',
                  cursor: 'pointer',
                  borderRadius: '14px',
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 600,
                  fontSize: '16px',
                  lineHeight: 1.35,
                  color: 'var(--dark)',
                }}
              >
                {f.question}
                <span
                  className="faq-icon"
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: 'var(--surface)',
                    color: 'var(--petrol)',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '18px',
                    lineHeight: 1,
                  }}
                >
                  +
                </span>
              </summary>
              <p style={{ padding: '0 22px 20px', fontSize: '15px', color: 'var(--ink-soft)', lineHeight: 1.65 }}>
                {f.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Acerca de', href: '/#acerca' },
  { label: 'Casos', href: '/casos' },
  { label: 'Blog', href: '/#blog' },
  { label: 'Contacto', href: '/#contacto' },
] as const

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--dark)',
        color: 'rgba(255,255,255,0.7)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        paddingTop: '72px',
      }}
    >
      {/* ── Main grid ── */}
      <div className="container-sil grid gap-12 md:grid-cols-[1.4fr_1fr_1.2fr] md:gap-14">

        {/* Col 1 — Brand */}
        <div>
          <div className="flex items-center gap-[10px] mb-4">
            <span
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                background: 'var(--petrol)',
                color: 'var(--yellow)',
                fontFamily: 'var(--font-sora)',
                fontWeight: 800,
                fontSize: '14px',
                letterSpacing: '0.02em',
                border: '1px solid rgba(255,255,255,0.10)',
              }}
              className="grid place-items-center flex-none"
            >
              S
            </span>
            <span
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: '14px',
                color: '#fff',
              }}
            >
              SIL · Soluciones Industriales y Logísticas
            </span>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-fraunces)',
              fontStyle: 'italic',
              color: 'var(--yellow)',
              fontSize: '15px',
              lineHeight: 1.5,
              maxWidth: '360px',
              marginBottom: '24px',
            }}
          >
            &quot;Tu operación creció. Tus procesos no.&quot;
          </p>

          {/* Social links */}
          <div className="flex gap-[10px]">
            <a
              href="https://instagram.com/sil.solucionesindustriales"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de SIL"
              style={{
                width: '40px',
                height: '40px',
                minHeight: '44px',
                minWidth: '44px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.06)',
                transition: 'all 0.25s var(--ease)',
              }}
              className="grid place-items-center hover:bg-yellow hover:text-dark text-white/70"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://wa.me/543364688954"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp de SIL"
              style={{
                width: '40px',
                height: '40px',
                minHeight: '44px',
                minWidth: '44px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.06)',
                transition: 'all 0.25s var(--ease)',
              }}
              className="grid place-items-center hover:bg-yellow hover:text-dark text-white/70"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
                <path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4a7.94 7.94 0 0 0-6.88 11.9L4 20l4.22-1.1a7.94 7.94 0 0 0 3.82.98 7.94 7.94 0 0 0 7.94-7.94 7.9 7.9 0 0 0-2.39-5.62z" />
              </svg>
            </a>
            <a
              href="mailto:contacto@silsolucionesindustriales.com"
              aria-label="Email de SIL"
              style={{
                width: '40px',
                height: '40px',
                minHeight: '44px',
                minWidth: '44px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.06)',
                transition: 'all 0.25s var(--ease)',
              }}
              className="grid place-items-center hover:bg-yellow hover:text-dark text-white/70"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </a>
          </div>
        </div>

        {/* Col 2 — Navigation */}
        <div>
          <h4
            style={{
              fontFamily: 'var(--font-sora)',
              fontWeight: 600,
              fontSize: '12px',
              color: 'rgba(255,255,255,0.5)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            Navegación
          </h4>
          <ul className="grid gap-3 list-none">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  style={{
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: '14px',
                    transition: 'color 0.2s',
                    minHeight: '44px',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                  className="hover:text-yellow"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Contact */}
        <div>
          <h4
            style={{
              fontFamily: 'var(--font-sora)',
              fontWeight: 600,
              fontSize: '12px',
              color: 'rgba(255,255,255,0.5)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            Contacto
          </h4>
          <div className="grid gap-[14px]">
            <ContactItem
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.92z" />
                </svg>
              }
              label="Teléfono"
              value="+54 9 336 468-8954"
              href="tel:+5493364688954"
            />
            <ContactItem
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              }
              label="Email"
              value="contacto@silsolucionesindustriales.com"
              href="mailto:contacto@silsolucionesindustriales.com"
            />
            <ContactItem
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              }
              label="Dirección"
              value="Balcarce 290, San Nicolás de los Arroyos, BA"
            />
            <ContactItem
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              }
              label="Segunda base"
              value="San Martín 1150, Rosario, Santa Fe"
            />
            <ContactItem
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                </svg>
              }
              label="Instagram"
              value="@sil.solucionesindustriales"
              href="https://instagram.com/sil.solucionesindustriales"
            />
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        className="container-sil mt-[72px] flex flex-wrap gap-4 justify-between items-center py-6"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <p
          style={{
            fontSize: '12px',
            color: 'rgba(255,255,255,0.4)',
            fontFamily: 'var(--font-jetbrains)',
          }}
        >
          © {new Date().getFullYear()} SIL Soluciones Industriales y Logísticas · Todos los derechos reservados.
        </p>
        <div className="flex gap-[18px]">
          <Link
            href="/privacidad"
            style={{
              fontSize: '12px',
              color: 'rgba(255,255,255,0.4)',
              fontFamily: 'var(--font-jetbrains)',
              letterSpacing: '0.04em',
              minHeight: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              transition: 'color 0.2s',
            }}
            className="hover:text-white/70"
          >
            Privacidad
          </Link>
          <Link
            href="/terminos"
            style={{
              fontSize: '12px',
              color: 'rgba(255,255,255,0.4)',
              fontFamily: 'var(--font-jetbrains)',
              letterSpacing: '0.04em',
              minHeight: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              transition: 'color 0.2s',
            }}
            className="hover:text-white/70"
          >
            Términos
          </Link>
        </div>
      </div>
    </footer>
  )
}

// ── Helper component ──────────────────────────────────────────────────────────

interface ContactItemProps {
  icon: React.ReactNode
  label: string
  value: string
  href?: string
}

function ContactItem({ icon, label, value, href }: ContactItemProps) {
  const inner = (
    <div className="flex gap-3 items-start" style={{ fontSize: '14px' }}>
      <span
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          background: 'rgba(255,255,255,0.06)',
          color: 'var(--yellow)',
          flexShrink: 0,
        }}
        className="grid place-items-center"
      >
        <span style={{ width: '14px', height: '14px', display: 'block' }}>{icon}</span>
      </span>
      <div>
        <small
          style={{
            display: 'block',
            color: 'rgba(255,255,255,0.4)',
            fontFamily: 'var(--font-jetbrains)',
            fontSize: '10px',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: '2px',
          }}
        >
          {label}
        </small>
        <span style={{ color: 'rgba(255,255,255,0.7)' }}>{value}</span>
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
        {inner}
      </a>
    )
  }
  return <div>{inner}</div>
}

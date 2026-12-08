import { existsSync } from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import { cases } from '@/src/lib/cases-data'
import type { ClientLogoAsset } from '@/src/types'

// Logo files are supplied by SIL in public/images/clientes/ (lowercase — the host is case-sensitive).
// They are PNGs with the background baked in (no alpha), so they sit on neutral white tiles:
// no grayscale, no blend modes. A missing file falls back to the company name as text.
const LOGO_DIR = path.join(process.cwd(), 'public', 'images', 'clientes')

/** Card tiles render logos smaller than the strip. */
const CARD_SCALE = 0.8

interface LogoTileProps {
  logo: ClientLogoAsset
  name: string
  size?: 'strip' | 'card'
}

// Server component: file presence is checked at render (build) time,
// so adding or replacing a logo requires a rebuild/redeploy.
export function LogoTile({ logo, name, size = 'strip' }: LogoTileProps) {
  const hasFile = existsSync(path.join(LOGO_DIR, logo.file))
  const displayHeight = Math.round(logo.displayHeight * (size === 'card' ? CARD_SCALE : 1))
  const displayWidth = Math.round((displayHeight * logo.width) / logo.height)

  return (
    <div className={size === 'card' ? 'client-logo-tile client-logo-tile--card' : 'client-logo-tile'}>
      {hasFile ? (
        <Image
          src={`/images/clientes/${logo.file}`}
          alt={name}
          width={logo.width}
          height={logo.height}
          // Tiny low-res PNGs: re-encoding to AVIF/WebP would only soften them further.
          unoptimized
          style={{ height: `${displayHeight}px`, width: `${displayWidth}px`, objectFit: 'contain' }}
        />
      ) : (
        <span
          style={{
            fontFamily: 'var(--font-sora)',
            fontWeight: 600,
            fontSize: size === 'card' ? '15px' : '17px',
            letterSpacing: '-0.01em',
            color: 'var(--ink-soft)',
            whiteSpace: 'nowrap',
          }}
        >
          {name}
        </span>
      )}
    </div>
  )
}

export default function ClientLogos() {
  return (
    <section
      aria-labelledby="clientes-title"
      style={{ background: '#fff', paddingBlock: 'clamp(56px,7vw,88px)', borderBottom: '1px solid var(--line)' }}
    >
      <div className="container-sil">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p
            style={{
              fontFamily: 'var(--font-jetbrains)',
              fontSize: '11px',
              color: 'var(--petrol)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: '16px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span style={{ width: '20px', height: '1px', background: 'var(--petrol)', flexShrink: 0 }} aria-hidden="true" />
            Clientes
          </p>
          <h2
            id="clientes-title"
            style={{
              fontFamily: 'var(--font-sora)',
              fontWeight: 700,
              fontSize: 'clamp(1.75rem,3.2vw,2.5rem)',
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: 'var(--dark)',
            }}
          >
            Empresas que confían en nosotros
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4 lg:gap-8">
          {cases.map((c) => (
            <li key={c.id}>
              <LogoTile logo={c.logo} name={c.company} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

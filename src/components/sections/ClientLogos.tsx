import { existsSync } from 'node:fs'
import path from 'node:path'
import Image from 'next/image'

interface ClientLogo {
  name: string
  file: string
}

// Logo files are supplied by SIL: drop them in public/images/clientes/ with these exact names.
// A missing file falls back to the company name as text. Logos are never generated or traced.
const CLIENTS: ClientLogo[] = [
  { name: 'DIPAL', file: 'dipal.svg' },
  { name: 'Alimentos Zyma', file: 'alimentos-zyma.svg' },
  { name: 'Pronto Equipamientos', file: 'pronto-equipamientos.svg' },
  { name: 'Pontec S.A.', file: 'pontec.svg' },
]

const LOGO_DIR = path.join(process.cwd(), 'public', 'images', 'clientes')

// Server component: file presence is checked when the page is rendered at build time,
// so adding a logo requires a rebuild/redeploy.
export default function ClientLogos() {
  const clients = CLIENTS.map((c) => ({ ...c, hasFile: existsSync(path.join(LOGO_DIR, c.file)) }))

  return (
    <section
      aria-labelledby="clientes-title"
      style={{ background: '#fff', paddingBlock: 'clamp(48px,6vw,72px)', borderBottom: '1px solid var(--line)' }}
    >
      <div className="container-sil">
        <h2
          id="clientes-title"
          style={{
            fontFamily: 'var(--font-jetbrains)',
            fontWeight: 400,
            fontSize: '11px',
            color: 'var(--petrol)',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            textAlign: 'center',
            marginBottom: '32px',
          }}
        >
          Empresas que confían en nosotros
        </h2>

        <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:gap-x-16 lg:flex-nowrap">
          {clients.map((c) => (
            <li key={c.file} className="flex items-center justify-center" style={{ minHeight: '40px' }}>
              {c.hasFile ? (
                <Image
                  src={`/images/clientes/${c.file}`}
                  alt={c.name}
                  width={160}
                  height={40}
                  className="grayscale opacity-70 transition duration-300 hover:grayscale-0 hover:opacity-100 motion-reduce:transition-none"
                  style={{ maxHeight: '40px', width: 'auto', height: 'auto' }}
                />
              ) : (
                <span
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontWeight: 600,
                    fontSize: '17px',
                    letterSpacing: '-0.01em',
                    color: 'var(--ink-soft)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

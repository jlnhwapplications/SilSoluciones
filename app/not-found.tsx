import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'

export const metadata: Metadata = {
  title: 'Página no encontrada | SIL',
}

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        style={{
          background: 'linear-gradient(180deg,#0F2129 0%,#172B36 100%)',
          color: '#fff',
          minHeight: '80vh',
          display: 'grid',
          placeItems: 'center',
          textAlign: 'center',
          paddingBlock: 'clamp(80px,12vw,140px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at center,rgba(255,200,1,0.07),transparent 55%)',
            pointerEvents: 'none',
          }}
        />
        <div className="container-sil" style={{ position: 'relative', maxWidth: '560px' }}>
          <p
            style={{
              fontFamily: 'var(--font-fraunces)',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(5rem,14vw,9rem)',
              color: 'var(--yellow)',
              lineHeight: 1,
              margin: '0 0 24px',
              opacity: 0.6,
            }}
            aria-hidden="true"
          >
            404
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-sora)',
              fontWeight: 700,
              fontSize: 'clamp(1.5rem,3vw,2.25rem)',
              letterSpacing: '-0.025em',
              marginBottom: '16px',
            }}
          >
            Esta página no existe.
          </h1>
          <p
            style={{
              fontSize: 'clamp(14px,1.1vw,16px)',
              color: 'rgba(255,255,255,0.6)',
              lineHeight: 1.65,
              marginBottom: '32px',
            }}
          >
            Puede que la URL esté mal escrita o que la página haya sido movida.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            <Link href="/" className="btn btn-primary">
              Volver al inicio
            </Link>
            <Link href="/contacto" className="btn btn-glass">
              Contactarnos
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}

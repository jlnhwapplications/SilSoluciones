'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Acerca de', href: '/#acerca' },
  { label: 'Casos', href: '/#casos' },
  { label: 'Blog', href: '/#blog' },
] as const

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 32)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      {/* ── Fixed wrapper — floats over hero, no flow gap ── */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-4 sm:px-6">

        {/* ── Desktop glass pill ── */}
        <div
          style={{
            maxWidth: '1180px',
            marginInline: 'auto',
            marginTop: scrolled ? '12px' : '16px',
            background: scrolled
              ? 'rgba(255,255,255,0.82)'
              : 'rgba(23,43,54,0.58)',
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            border: scrolled
              ? '1px solid rgba(17,43,54,0.08)'
              : '1px solid rgba(255,255,255,0.09)',
            boxShadow: scrolled
              ? '0 10px 32px rgba(10,20,25,0.08),inset 0 1px 0 rgba(255,255,255,0.6)'
              : 'inset 0 1px 0 rgba(255,255,255,0.11),inset 0 -1px 0 rgba(0,0,0,0.22),0 12px 40px rgba(0,0,0,0.25)',
            color: scrolled ? 'var(--dark)' : '#fff',
            transition: 'background 0.35s var(--ease), border-color 0.35s var(--ease), box-shadow 0.35s var(--ease), color 0.35s var(--ease), margin-top 0.35s var(--ease)',
          }}
          className="pointer-events-auto hidden md:flex items-center gap-6 rounded-full px-5 py-[10px]"
        >
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-[10px]"
            style={{ textShadow: scrolled ? 'none' : '0 1px 4px rgba(0,0,0,0.45)' }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                background: '#172B36',
                color: 'var(--yellow)',
                border: scrolled ? '1px solid rgba(17,43,54,0.1)' : '1px solid rgba(255,255,255,0.12)',
                fontFamily: 'var(--font-sora)',
                fontWeight: 800,
                fontSize: '14px',
                letterSpacing: '0.02em',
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
                letterSpacing: '-0.01em',
                color: scrolled ? 'var(--dark)' : '#fff',
                whiteSpace: 'nowrap',
              }}
            >
              Soluciones Industriales
            </span>
          </Link>

          {/* Nav links */}
          <nav className="flex gap-1 ml-auto" aria-label="Navegación principal">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                style={{
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 600,
                  fontSize: '13px',
                  padding: '8px 14px',
                  borderRadius: '999px',
                  color: scrolled ? 'var(--ink-soft)' : 'rgba(255,255,255,0.78)',
                  textShadow: scrolled ? 'none' : '0 1px 4px rgba(0,0,0,0.45)',
                  minHeight: '44px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  transition: 'all 0.25s var(--ease)',
                }}
                className="hover:opacity-100"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <Link href="/#contacto" className="btn btn-primary btn-sm flex-none">
            Diagnóstico gratis
          </Link>
        </div>

        {/* ── Mobile top bar ── */}
        <div
          style={{
            background: scrolled ? 'rgba(255,255,255,0.90)' : 'rgba(23,43,54,0.72)',
            backdropFilter: 'blur(20px) saturate(160%)',
            WebkitBackdropFilter: 'blur(20px) saturate(160%)',
            border: scrolled ? '1px solid rgba(17,43,54,0.08)' : '1px solid rgba(255,255,255,0.09)',
            borderRadius: '16px',
            marginTop: '12px',
            color: scrolled ? 'var(--dark)' : '#fff',
            transition: 'all 0.35s var(--ease)',
          }}
          className="pointer-events-auto flex md:hidden items-center justify-between px-4 py-3"
        >
          <Link href="/" className="flex items-center gap-2">
            <span
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                background: '#172B36',
                color: 'var(--yellow)',
                fontFamily: 'var(--font-sora)',
                fontWeight: 800,
                fontSize: '12px',
              }}
              className="grid place-items-center flex-none"
            >
              S
            </span>
            <span
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: '13px',
                color: scrolled ? 'var(--dark)' : '#fff',
              }}
            >
              SIL
            </span>
          </Link>
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            style={{ minHeight: '44px', minWidth: '44px', color: scrolled ? 'var(--dark)' : '#fff' }}
            className="flex items-center justify-center"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm md:hidden"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            style={{ background: 'var(--dark)', borderLeft: '1px solid rgba(255,255,255,0.08)' }}
            className="fixed top-0 right-0 z-[61] h-full w-72 flex flex-col md:hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/8">
              <span style={{ fontFamily: 'var(--font-sora)', fontWeight: 700, fontSize: '14px', color: '#fff' }}>
                Menú
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú"
                style={{ minHeight: '44px', minWidth: '44px', color: 'rgba(255,255,255,0.5)' }}
                className="flex items-center justify-center hover:text-white transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-4 flex-1" aria-label="Navegación móvil">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontWeight: 600,
                    fontSize: '15px',
                    color: 'rgba(255,255,255,0.78)',
                    borderRadius: '12px',
                    padding: '14px 16px',
                    minHeight: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'all 0.2s var(--ease)',
                  }}
                  className="hover:bg-white/6 hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="p-4 border-t border-white/8">
              <Link
                href="/#contacto"
                onClick={() => setMenuOpen(false)}
                className="btn btn-primary w-full justify-center"
              >
                Diagnóstico gratis
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  )
}

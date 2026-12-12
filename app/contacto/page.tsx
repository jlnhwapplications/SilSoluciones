'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'
import { ToastContainer, useToast } from '@/src/components/ui/Toast'
import { services } from '@/src/lib/services-data'
import type { ContactFormData, ContactSubmission } from '@/src/types'

const TOPICS = [...services.map((s) => s.title), 'Otro']

const WA_URL =
  'https://wa.me/543364688954?text=' +
  encodeURIComponent('Hola, me gustaría agendar un diagnóstico gratuito de mi operación.')

const inputStyle: React.CSSProperties = {
  width: '100%',
  minHeight: '44px',
  padding: '10px 14px',
  borderRadius: '10px',
  border: '1.5px solid var(--line)',
  fontFamily: 'var(--font-inter)',
  fontSize: '14px',
  color: 'var(--ink)',
  background: '#fff',
  outline: 'none',
  transition: 'border-color 0.2s var(--ease)',
  boxSizing: 'border-box',
}

const MAX_FIELD_LENGTH = 200
const MAX_MESSAGE_LENGTH = 2000

/** Off-screen (not display:none) so naive bots still see and fill it. */
const honeypotStyle: React.CSSProperties = {
  position: 'absolute',
  left: '-10000px',
  top: 'auto',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontFamily: 'var(--font-sora)',
  fontWeight: 600,
  fontSize: '13px',
  color: 'var(--dark)',
  marginBottom: '4px',
}

export default function ContactoPage() {
  const { toasts, toast, dismiss } = useToast()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<ContactFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    topic: '',
    message: '',
  })
  // Anti-spam: honeypot value + time the form became interactive
  const [website, setWebsite] = useState('')
  const renderedAt = useRef(0)

  useEffect(() => {
    renderedAt.current = Date.now()
  }, [])

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          website,
          renderedAt: renderedAt.current,
        } satisfies ContactSubmission),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Error desconocido')
      toast('¡Mensaje enviado! Te contactamos en menos de 24 hs.', 'success')
      setForm({ name: '', company: '', email: '', phone: '', topic: '', message: '' })
      renderedAt.current = Date.now()
    } catch (err) {
      toast(
        err instanceof Error ? err.message : 'No pudimos enviar el mensaje. Intentá de nuevo.',
        'error',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section
          style={{
            background: 'linear-gradient(180deg,#0F2129 0%,#172B36 100%)',
            color: '#fff',
            paddingTop: 'clamp(96px,8vw,112px)',
            paddingBottom: 'clamp(32px,3vw,40px)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 60% 50%,rgba(255,200,1,0.09),transparent 55%)',
              pointerEvents: 'none',
            }}
          />
          <div className="container-sil" style={{ position: 'relative', maxWidth: '840px' }}>
            <div
              style={{
                fontFamily: 'var(--font-jetbrains)',
                fontSize: '11px',
                color: 'var(--yellow)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <span style={{ width: '24px', height: '1px', background: 'var(--yellow)', flexShrink: 0 }} aria-hidden="true" />
              Contacto
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(2rem,3.6vw,2.75rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.03em',
                marginBottom: '12px',
              }}
            >
              Hablemos de{' '}
              <em
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: 'var(--yellow)',
                }}
              >
                tu operación.
              </em>
            </h1>
            <p style={{ fontSize: 'clamp(15px,1.2vw,17px)', color: 'rgba(255,255,255,0.7)', lineHeight: 1.65 }}>
              En 30 minutos te decimos si podemos ayudarte y cómo. Sin compromiso, sin venta forzada.
            </p>
          </div>
        </section>

        {/* Form + info */}
        <section style={{ background: 'var(--light)', paddingTop: '32px', paddingBottom: 'clamp(64px,8vw,96px)' }}>
          <div
            className="container-sil"
            style={{
              display: 'grid',
              gap: '48px',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,400px),1fr))',
              alignItems: 'start',
            }}
          >
            {/* Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              style={{
                background: '#fff',
                borderRadius: '20px',
                padding: 'clamp(20px,2vw,24px)',
                border: '1px solid var(--line)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                position: 'relative',
              }}
            >
              {/* Honeypot — hidden from humans and assistive tech; must stay empty */}
              <div aria-hidden="true" style={honeypotStyle}>
                <label htmlFor="website">Sitio web</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <h2
                style={{
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 700,
                  fontSize: '18px',
                  color: 'var(--dark)',
                  letterSpacing: '-0.015em',
                  margin: 0,
                }}
              >
                Envianos un mensaje
              </h2>

              <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))' }}>
                <div>
                  <label htmlFor="name" style={labelStyle}>Nombre <span aria-hidden="true" style={{ color: 'var(--orange)' }}>*</span></label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="given-name"
                    value={form.name}
                    onChange={handleChange}
                    maxLength={MAX_FIELD_LENGTH}
                    placeholder="Tu nombre"
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--petrol)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--line)')}
                  />
                </div>
                <div>
                  <label htmlFor="company" style={labelStyle}>Empresa <span aria-hidden="true" style={{ color: 'var(--orange)' }}>*</span></label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    value={form.company}
                    onChange={handleChange}
                    maxLength={MAX_FIELD_LENGTH}
                    placeholder="Nombre de tu empresa"
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--petrol)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--line)')}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" style={labelStyle}>Email <span aria-hidden="true" style={{ color: 'var(--orange)' }}>*</span></label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  maxLength={MAX_FIELD_LENGTH}
                  placeholder="tu@empresa.com"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--petrol)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--line)')}
                />
              </div>

              <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))' }}>
                <div>
                  <label htmlFor="phone" style={labelStyle}>Teléfono</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength={MAX_FIELD_LENGTH}
                    placeholder="+54 336 ..."
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--petrol)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--line)')}
                  />
                </div>
                <div>
                  <label htmlFor="topic" style={labelStyle}>Tema</label>
                  <select
                    id="topic"
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--petrol)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--line)')}
                  >
                    <option value="">Seleccioná un servicio</option>
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" style={labelStyle}>Mensaje <span aria-hidden="true" style={{ color: 'var(--orange)' }}>*</span></label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  maxLength={MAX_MESSAGE_LENGTH}
                  placeholder="Contanos brevemente cuál es el principal desafío de tu operación..."
                  style={{ ...inputStyle, resize: 'vertical', minHeight: '88px' }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--petrol)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--line)')}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'Enviando…' : 'Solicitar diagnóstico'}
                {!loading && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                )}
              </button>

              <p style={{ fontSize: '12px', color: 'var(--ink-soft)', lineHeight: 1.5, margin: 0 }}>
                Al enviar el formulario aceptás nuestra{' '}
                <Link
                  href="/privacidad"
                  style={{ color: 'var(--petrol)', textDecoration: 'underline', textUnderlineOffset: '2px' }}
                >
                  política de privacidad
                </Link>
                .
              </p>
            </form>

            {/* Contact info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div
                style={{
                  background: '#fff',
                  borderRadius: '20px',
                  padding: '28px',
                  border: '1px solid var(--line)',
                }}
              >
                <h2
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontWeight: 700,
                    fontSize: '16px',
                    color: 'var(--dark)',
                    marginBottom: '20px',
                  }}
                >
                  O contactanos directo
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <ContactRow
                    label="WhatsApp"
                    value="+54 9 336 468-8954"
                    href={WA_URL}
                    external
                  />
                  <ContactRow
                    label="Email"
                    value="contacto@silsolucionesindustriales.com"
                    href="mailto:contacto@silsolucionesindustriales.com"
                  />
                  <ContactRow
                    label="Dirección"
                    value="Balcarce 290, San Nicolás de los Arroyos, Buenos Aires"
                  />
                  <ContactRow
                    label="Segunda base"
                    value="San Martín 1150, Rosario, Santa Fe"
                  />
                  <ContactRow
                    label="Instagram"
                    value="@sil.solucionesindustriales"
                    href="https://instagram.com/sil.solucionesindustriales"
                    external
                  />
                </div>
              </div>

              <div
                style={{
                  background: 'var(--dark)',
                  borderRadius: '20px',
                  padding: '28px',
                  color: '#fff',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-jetbrains)',
                    fontSize: '11px',
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    marginBottom: '12px',
                  }}
                >
                  Tiempo de respuesta
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontWeight: 700,
                    fontSize: '1.5rem',
                    letterSpacing: '-0.025em',
                    marginBottom: '8px',
                    color: 'var(--yellow)',
                  }}
                >
                  Menos de 24 hs
                </p>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                  Respondemos todos los mensajes en días hábiles. Para urgencias, usá WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFAB />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </>
  )
}

function ContactRow({
  label,
  value,
  href,
  external,
}: {
  label: string
  value: string
  href?: string
  external?: boolean
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      <span
        style={{
          fontFamily: 'var(--font-jetbrains)',
          fontSize: '10px',
          color: 'var(--petrol)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
      {href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          style={{
            fontFamily: 'var(--font-sora)',
            fontSize: '14px',
            color: 'var(--dark)',
            fontWeight: 500,
            textDecoration: 'none',
            wordBreak: 'break-all',
          }}
        >
          {value}
        </a>
      ) : (
        <span style={{ fontFamily: 'var(--font-sora)', fontSize: '14px', color: 'var(--dark)', fontWeight: 500, lineHeight: 1.4 }}>
          {value}
        </span>
      )}
    </div>
  )
}

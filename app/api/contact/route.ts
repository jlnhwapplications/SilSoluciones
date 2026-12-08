import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import type { ContactFormData, ContactSubmission } from '@/src/types'

// TODO: IP-based rate limiting is NOT implemented. It needs shared state (Redis /
// Upstash / a DB table) — an in-memory Map would reset on every Node process
// restart and wouldn't be shared across instances. Current protection is the
// honeypot + timing check + length caps below.

const MIN_FILL_MS = 3000
const MAX_MESSAGE_LENGTH = 2000
const MAX_FIELD_LENGTH = 200
const SINGLE_LINE_FIELDS = ['name', 'company', 'email', 'phone', 'topic'] as const

const GENERIC_ERROR = 'No pudimos enviar el mensaje. Intentá de nuevo en unos minutos.'

/** Fake success returned to suspected bots — never reveal the rejection. */
const silentlyAccept = () => NextResponse.json({ ok: true }, { status: 200 })

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Strip CR/LF from single-line fields (prevents header-style injection). */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

function buildHtml(data: ContactFormData): string {
  const rows = [
    ['Nombre', data.name],
    ['Empresa', data.company],
    ['Email', data.email],
    ...(data.phone ? [['Teléfono', data.phone]] : []),
    ...(data.topic ? [['Tema', data.topic]] : []),
    ['Mensaje', data.message],
    ...(data.leadMagnetOptIn != null
      ? [['Descarga recurso', data.leadMagnetOptIn ? 'Sí' : 'No']]
      : []),
  ] as [string, string][]

  const tableRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 16px;background:#f1f6f4;font-weight:600;font-family:sans-serif;font-size:13px;color:#102028;white-space:nowrap;vertical-align:top;border-bottom:1px solid #e0eae5;">${label}</td>
          <td style="padding:10px 16px;font-family:sans-serif;font-size:13px;color:#102028;border-bottom:1px solid #e0eae5;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('')

  return `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8" /><title>Nuevo contacto — SIL</title></head>
<body style="margin:0;padding:0;background:#f1f6f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f6f4;padding:40px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(10,20,25,0.08);">
        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#172B36,#114C5A);padding:28px 32px;">
            <p style="margin:0;font-family:sans-serif;font-size:12px;color:rgba(255,255,255,0.5);letter-spacing:0.12em;text-transform:uppercase;">Soluciones Industriales y Logísticas</p>
            <h1 style="margin:8px 0 0;font-family:sans-serif;font-size:22px;font-weight:700;color:#fff;">Nuevo mensaje de contacto</h1>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:0;">
            <table width="100%" cellpadding="0" cellspacing="0">
              ${tableRows}
            </table>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="padding:20px 32px;background:#f1f6f4;font-family:sans-serif;font-size:11px;color:rgba(16,32,40,0.5);text-align:center;">
            Este email fue generado automáticamente desde el sitio silsolucionesindustriales.com
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

function buildText(data: ContactFormData): string {
  return [
    'NUEVO CONTACTO — SIL',
    '--------------------',
    `Nombre:  ${oneLine(data.name)}`,
    `Empresa: ${oneLine(data.company)}`,
    `Email:   ${oneLine(data.email)}`,
    data.phone ? `Tel:     ${oneLine(data.phone)}` : null,
    data.topic ? `Tema:    ${oneLine(data.topic)}` : null,
    '',
    data.message,
  ]
    .filter((l) => l !== null)
    .join('\n')
}

function validate(body: unknown): body is ContactFormData {
  if (!body || typeof body !== 'object') return false
  const b = body as Record<string, unknown>
  return (
    typeof b.name === 'string' && b.name.trim().length >= 2 &&
    typeof b.company === 'string' && b.company.trim().length >= 1 &&
    typeof b.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.message === 'string' && b.message.trim().length >= 10
  )
}

/** Returns true when any field exceeds its hard cap. */
function exceedsLengthCaps(b: Record<string, unknown>): boolean {
  if (typeof b.message === 'string' && b.message.length > MAX_MESSAGE_LENGTH) return true
  return SINGLE_LINE_FIELDS.some(
    (key) => typeof b[key] === 'string' && (b[key] as string).length > MAX_FIELD_LENGTH
  )
}

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Cuerpo de solicitud inválido.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Cuerpo de solicitud inválido.' }, { status: 400 })
  }
  const raw = body as Record<string, unknown> & Pick<ContactSubmission, 'website' | 'renderedAt'>

  // ── Anti-spam 1: honeypot ──
  if (typeof raw.website === 'string' && raw.website.length > 0) {
    return silentlyAccept()
  }

  // ── Anti-spam 2: timing check ──
  // renderedAt comes from the browser clock. A negative delta means the client
  // clock runs ahead of the server's: let it through rather than silently
  // dropping a real lead.
  if (typeof raw.renderedAt !== 'number' || !Number.isFinite(raw.renderedAt)) {
    return silentlyAccept()
  }
  const elapsed = Date.now() - raw.renderedAt
  if (elapsed >= 0 && elapsed < MIN_FILL_MS) {
    return silentlyAccept()
  }
  if (elapsed < 0) {
    console.warn(`[contact/route] renderedAt is ${-elapsed}ms in the future (client clock skew) — accepted`)
  }

  // ── Anti-spam 3: length caps ──
  if (exceedsLengthCaps(raw)) {
    return NextResponse.json(
      { error: 'Uno de los campos supera la longitud máxima permitida.' },
      { status: 422 }
    )
  }

  if (!validate(raw)) {
    return NextResponse.json(
      { error: 'Faltan campos requeridos o el formato es inválido.' },
      { status: 422 }
    )
  }

  const data: ContactFormData = raw

  // Read config at request time so a missing var never breaks the build.
  const apiKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CONTACT_TO_EMAIL
  const fromEmail = process.env.CONTACT_FROM_EMAIL
  const missing = [
    !apiKey && 'RESEND_API_KEY',
    !toEmail && 'CONTACT_TO_EMAIL',
    !fromEmail && 'CONTACT_FROM_EMAIL',
  ].filter(Boolean)
  if (!apiKey || !toEmail || !fromEmail) {
    console.error(`[contact/route] Missing env var(s): ${missing.join(', ')}`)
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 })
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: oneLine(data.email),
      subject: `Nuevo contacto de ${oneLine(data.name)} — ${oneLine(data.company)}`,
      html: buildHtml(data),
      text: buildText(data),
    })

    // Resend returns API errors instead of throwing them.
    if (error) {
      console.error('[contact/route] Resend API error:', error)
      return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 })
    }

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch (err) {
    console.error('[contact/route] Resend error:', err)
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
}

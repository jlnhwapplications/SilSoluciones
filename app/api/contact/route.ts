import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import type { ContactFormData } from '@/src/types'

const resend = new Resend(process.env.RESEND_API_KEY)

const TO_EMAIL = 'contacto@silsolucionesindustriales.com'
const FROM_EMAIL = 'onboarding@resend.dev' // swap to a verified domain once DNS is set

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
          <td style="padding:10px 16px;font-family:sans-serif;font-size:13px;color:#102028;border-bottom:1px solid #e0eae5;">${value}</td>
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
    `Nombre:  ${data.name}`,
    `Empresa: ${data.company}`,
    `Email:   ${data.email}`,
    data.phone ? `Tel:     ${data.phone}` : null,
    data.topic ? `Tema:    ${data.topic}` : null,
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

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Cuerpo de solicitud inválido.' }, { status: 400 })
  }

  if (!validate(body)) {
    return NextResponse.json(
      { error: 'Faltan campos requeridos o el formato es inválido.' },
      { status: 422 }
    )
  }

  const data = body as ContactFormData

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: data.email,
      subject: `Nuevo contacto de ${data.name} — ${data.company}`,
      html: buildHtml(data),
      text: buildText(data),
    })

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch (err) {
    console.error('[contact/route] Resend error:', err)
    return NextResponse.json(
      { error: 'No pudimos enviar el mensaje. Intentá de nuevo en unos minutos.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
}

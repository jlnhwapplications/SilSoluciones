import type { Metadata } from 'next'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'

const CANONICAL = 'https://silsolucionesindustriales.com/privacidad'

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description:
    'Cómo SIL trata los datos personales que recibe a través de su sitio web y su formulario de contacto.',
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
}

const EMAIL = 'contacto@silsolucionesindustriales.com'

// Legal copy. Keep verbatim: do not reword, expand or "improve".
const SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: 'Quiénes somos',
    paragraphs: [
      'SIL — Soluciones Industriales y Logísticas es una consultora de logística, gestión de stock y procesos operativos. El responsable del tratamiento de los datos personales es Martín González Ragolía, con domicilio en Balcarce 290, San Nicolás de los Arroyos, Provincia de Buenos Aires, Argentina.',
      'Podés contactarnos por cualquier cuestión relativa a esta política escribiendo a contacto@silsolucionesindustriales.com.',
    ],
  },
  {
    heading: 'Qué datos recolectamos',
    paragraphs: [
      'A través del formulario de contacto de este sitio recolectamos los datos que vos mismo nos proporcionás: nombre y apellido, empresa, correo electrónico, teléfono (opcional), el área sobre la que querés consultar (opcional) y el contenido de tu mensaje.',
      'No recolectamos datos sensibles en los términos del artículo 2 de la Ley 25.326, ni te pedimos información que no sea necesaria para responder tu consulta.',
      'Este sitio no utiliza cookies de seguimiento, perfilado publicitario ni herramientas de analítica de terceros.',
    ],
  },
  {
    heading: 'Para qué los usamos',
    paragraphs: [
      'Usamos tus datos con un único fin: responder tu consulta, entender tu necesidad operativa y, si corresponde, coordinar una primera reunión.',
      'No los utilizamos con fines publicitarios, no los cedemos, no los vendemos ni los transferimos a terceros con fines comerciales.',
    ],
  },
  {
    heading: 'Consentimiento',
    paragraphs: [
      'El envío del formulario implica tu consentimiento libre, expreso e informado para que tratemos tus datos con la finalidad descripta más arriba, conforme al artículo 5 de la Ley 25.326.',
    ],
  },
  {
    heading: 'Con quién los compartimos',
    paragraphs: [
      'Para que tu mensaje llegue a nuestra casilla de correo utilizamos Resend, un proveedor de infraestructura de envío de correo electrónico. Los datos que ingresás en el formulario se transmiten a través de sus servidores, que pueden estar ubicados fuera de la República Argentina.',
      'Este sitio está alojado en la infraestructura de Hostinger.',
      'Más allá de estos proveedores, necesarios para el funcionamiento del sitio y del formulario, no compartimos tus datos con nadie.',
    ],
  },
  {
    heading: 'Cuánto tiempo los conservamos',
    paragraphs: [
      'Conservamos los mensajes recibidos mientras exista interés en el servicio o dure la relación comercial, y por el plazo posterior que resulte necesario para atender obligaciones legales o contractuales. Cumplido ese plazo, los eliminamos.',
    ],
  },
  {
    heading: 'Tus derechos',
    paragraphs: [
      'Podés solicitar en cualquier momento el acceso, la rectificación, la actualización o la supresión de tus datos personales escribiendo a contacto@silsolucionesindustriales.com. Atendemos los pedidos dentro de los plazos que fija la Ley 25.326.',
      'El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley N° 25.326.',
      'La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.',
    ],
  },
  {
    heading: 'Seguridad',
    paragraphs: [
      'Aplicamos medidas técnicas y organizativas razonables para proteger los datos que recibimos. El sitio se sirve exclusivamente sobre HTTPS.',
    ],
  },
  {
    heading: 'Cambios en esta política',
    paragraphs: [
      'Si modificamos esta política, publicaremos la versión actualizada en esta misma página e indicaremos la fecha de la última actualización.',
    ],
  },
]

/** Renders a paragraph, turning the contact email into a mailto link without changing the text. */
function renderParagraph(text: string) {
  const parts = text.split(EMAIL)
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <a
          href={`mailto:${EMAIL}`}
          style={{ color: 'var(--petrol)', textDecoration: 'underline', textUnderlineOffset: '2px', overflowWrap: 'anywhere' }}
        >
          {EMAIL}
        </a>
      )}
    </span>
  ))
}

export default function PrivacidadPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section
          style={{
            background: 'linear-gradient(180deg,#0F2129 0%,#172B36 100%)',
            color: '#fff',
            paddingTop: 'clamp(100px,14vw,160px)',
            paddingBottom: 'clamp(48px,6vw,72px)',
          }}
        >
          <div className="container-sil" style={{ maxWidth: '720px' }}>
            <h1
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(2rem,4.5vw,3.25rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.03em',
                marginBottom: '16px',
              }}
            >
              Política de privacidad
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'rgba(255,255,255,0.6)',
                letterSpacing: '0.04em',
              }}
            >
              Última actualización: diciembre de 2026
            </p>
          </div>
        </section>

        {/* Content */}
        <section style={{ background: 'var(--light)', paddingBlock: 'clamp(56px,7vw,88px)' }}>
          <div className="container-sil" style={{ maxWidth: '720px' }}>
            <div
              style={{
                maxWidth: '68ch',
                fontFamily: 'var(--font-inter)',
                fontSize: '16px',
                lineHeight: 1.7,
                color: 'var(--ink)',
              }}
            >
              {SECTIONS.map(({ heading, paragraphs }, i) => (
                <section key={heading}>
                  <h2
                    style={{
                      fontFamily: 'var(--font-sora)',
                      fontWeight: 700,
                      fontSize: '1.25rem',
                      lineHeight: 1.3,
                      letterSpacing: '-0.015em',
                      color: 'var(--dark)',
                      marginTop: i === 0 ? 0 : '48px',
                      marginBottom: '16px',
                    }}
                  >
                    {heading}
                  </h2>
                  {paragraphs.map((p) => (
                    <p key={p} style={{ marginBottom: '16px' }}>
                      {renderParagraph(p)}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}

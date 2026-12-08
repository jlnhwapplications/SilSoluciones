import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'

// Static post stubs — replace with MDX/CMS when content is ready
const POSTS: Record<string, {
  slug: string
  title: string
  cat: string
  date: string
  readTime: string
  excerpt: string
  gradient: string
  body: string
}> = {
  '5-kpis-deposito-pyme': {
    slug: '5-kpis-deposito-pyme',
    cat: 'Gestión de stock',
    title: '5 KPIs que toda PyME debería medir en su depósito.',
    date: '15 mar 2026',
    readTime: '8 min',
    excerpt: 'La mayoría de las PyMEs no miden nada o miden lo de siempre. Te contamos cuáles son los cinco indicadores que realmente predicen problemas antes de que exploten.',
    gradient: 'linear-gradient(135deg,#172B36,#114C5A)',
    body: `La mayoría de los depósitos PyME que visitamos tienen un problema en común: o no miden nada, o miden lo de siempre (unidades vendidas, valor de stock total) sin que esos números les digan algo accionable.

Acá van los cinco KPIs que instalamos primero en cada cliente — los que detectan problemas antes de que se conviertan en crisis.

**1. Exactitud de inventario (Inventory Accuracy)**

El porcentaje de ítems cuyo stock físico coincide con el sistema. Un depósito bien gestionado apunta a 98%+. Si estás por debajo de 95%, hay un problema estructural de procesos o de sistema.

**2. Tasa de roturas de stock**

Porcentaje de pedidos que no pudieron completarse por faltante en el momento del picking. Una rotura de stock no es mala suerte — es un fallo de planificación.

**3. Días de inventario (Days of Inventory On Hand)**

Cuántos días de venta tenés cubiertos con el stock actual. Demasiado alto inmoviliza capital; demasiado bajo genera roturas. El target depende de tu lead time con proveedores.

**4. Tiempo de ciclo de picking**

Desde que se genera la orden hasta que el producto está en el muelle de despacho. Es el KPI que más impacta en la capacidad de respuesta al cliente.

**5. Tasa de discrepancias en recepción**

Porcentaje de recepciones con diferencias entre lo pedido, lo facturado y lo físicamente recibido. Alto impacto en exactitud de inventario y en relación con proveedores.`,
  },
  'como-implementamos-5s-sin-frenar-operacion': {
    slug: 'como-implementamos-5s-sin-frenar-operacion',
    cat: 'Metodología 5S',
    title: 'Cómo implementamos 5S sin frenar la operación.',
    date: '2 mar 2026',
    readTime: '12 min',
    excerpt: 'El error más común al arrancar con 5S es intentar ordenar todo de golpe. Acá explicamos el enfoque por zonas que usamos para no parar la producción.',
    gradient: 'linear-gradient(135deg,#114C5A,#FF9932)',
    body: `El error más común al arrancar con 5S es querer ordenar todo al mismo tiempo. El resultado: la operación se frena, el equipo se estresa y a las dos semanas todo vuelve al estado anterior.

**El enfoque por zonas**

Dividimos el depósito en zonas según impacto y tráfico. Empezamos siempre por las zonas de menor impacto operativo — las que podemos intervenir sin afectar el flujo principal. Así el equipo aprende la metodología antes de aplicarla donde más importa.

**Semana 1: Diagnóstico fotográfico**

Antes de mover nada, documentamos el estado actual con fotos sistemáticas. Esto tiene dos funciones: genera el antes/después que motiva al equipo y sirve como línea de base para las auditorías.

**Semanas 2-3: Seiri (Clasificar) en zona piloto**

Aplicamos la tarjeta roja a todo lo que no debería estar en la zona. La regla es simple: si no se usa en los últimos 30 días y no es necesario para los próximos 30, sale.

**Semanas 4-5: Seiton (Ordenar)**

Un lugar para cada cosa, cada cosa en su lugar. Definimos ubicaciones basadas en frecuencia de uso. Los más usados, más cerca. Señalética visual que cualquiera pueda entender sin preguntar.

**Sostenimiento: el paso que se omite**

El 5S sin Shitsuke (disciplina) dura tres meses. Instalamos una rutina de auditoría quincenal con check-list fotográfico. Los primeros meses la hace el consultor; después la hace el equipo interno.`,
  },
  'diseno-depositos-errores-comunes': {
    slug: 'diseno-depositos-errores-comunes',
    cat: 'Logística',
    title: 'Diseño de depósitos: los errores más comunes.',
    date: '18 feb 2026',
    readTime: '10 min',
    excerpt: 'Cuarenta por ciento de los problemas de picking que vemos tienen origen en el layout original del depósito. Te mostramos los patrones que se repiten.',
    gradient: 'linear-gradient(135deg,#FF9932,#FFC801)',
    body: `Cuarenta por ciento de los problemas de picking que diagnosticamos tienen un origen anterior a la operación: el diseño original del depósito. Y lo más frecuente es que ese diseño se hizo una sola vez, cuando la empresa era más pequeña, y nunca se revisó.

**Error 1: Recepción y despacho en el mismo muelle**

Mezclar el flujo de entrada con el de salida genera cuellos de botella constantes, riesgo de despachar producto sin verificar y confusión en el equipo. Siempre que el espacio lo permita, separar flujos es la primera intervención.

**Error 2: Ubicar los ítems de alta rotación al fondo**

Es el error más costoso en tiempo de picking. Los artículos A (alta rotación) deben estar en la zona dorada: cerca del despacho, a altura ergonómica, sin obstáculos. Parecería obvio, pero el 60% de los depósitos que visitamos tienen su top-20 al fondo.

**Error 3: Pasillos subdimensionados**

Un pasillo pensado para una persona resulta en cuellos de botella cuando el equipo crece o se incorpora un apilador. La regla básica: pasillo principal ≥ 3m, pasillos secundarios ≥ 1.8m para personal a pie.

**Error 4: Sin zona de staging**

La falta de un área de preparación de pedidos obliga a armar sobre el pasillo, bloqueando el tránsito. Una zona de staging bien dimensionada reduce el tiempo de preparación en promedio un 25%.

**Error 5: Layout fijo en operación variable**

El layout que funcionaba con 100 SKUs no funciona igual con 500. Recomendamos revisar el diseño cada vez que el catálogo crece más del 30% o cambia la mezcla de rotación.`,
  },
}

export function generateStaticParams() {
  return Object.keys(POSTS).map((slug) => ({ slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const post = POSTS[slug]
  if (!post) return {}
  return {
    // Post titles end with a period; drop it before the template appends the suffix.
    title: post.title.replace(/\.$/, ''),
    description: post.excerpt,
    alternates: { canonical: `https://silsolucionesindustriales.com/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://silsolucionesindustriales.com/blog/${slug}`,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

function renderBody(text: string) {
  return text.split('\n\n').map((block, i) => {
    if (block.startsWith('**') && block.endsWith('**')) {
      const heading = block.slice(2, -2)
      return (
        <h2
          key={i}
          style={{
            fontFamily: 'var(--font-sora)',
            fontWeight: 700,
            fontSize: 'clamp(1.1rem,1.8vw,1.35rem)',
            color: 'var(--dark)',
            letterSpacing: '-0.015em',
            marginTop: '36px',
            marginBottom: '12px',
          }}
        >
          {heading}
        </h2>
      )
    }
    // Inline bold within paragraph
    const parts = block.split(/(\*\*[^*]+\*\*)/)
    return (
      <p
        key={i}
        style={{
          fontSize: 'clamp(15px,1.1vw,17px)',
          color: 'var(--ink-soft)',
          lineHeight: 1.75,
          margin: 0,
        }}
      >
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={j} style={{ color: 'var(--ink)', fontWeight: 600 }}>{part.slice(2, -2)}</strong>
          }
          return part
        })}
      </p>
    )
  })
}

const DOT_PATTERN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'><circle cx='14' cy='14' r='1' fill='%23ffffff' fill-opacity='0.12'/></svg>")`

export default async function BlogPostPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const post = POSTS[slug]
  if (!post) notFound()

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section
          style={{
            background: 'linear-gradient(180deg,#172B36 0%,#0A1419 100%)',
            paddingTop: 'clamp(100px,14vw,160px)',
            paddingBottom: 'clamp(64px,8vw,80px)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle yellow glow matching the homepage hero */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 70% 40%,rgba(255,200,1,0.06),transparent 55%)',
              pointerEvents: 'none',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: DOT_PATTERN,
              backgroundSize: '28px 28px',
            }}
          />
          <div className="container-sil" style={{ position: 'relative', maxWidth: '720px' }}>
            {/* Back navigation */}
            <style>{`.blog-back:hover{background:rgba(255,255,255,0.18)!important}`}</style>
            <Link
              href="/blog"
              className="blog-back"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                minHeight: '44px',
                padding: '0 16px 0 12px',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.10)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.18)',
                fontFamily: 'var(--font-sora)',
                fontWeight: 600,
                fontSize: '13px',
                color: '#fff',
                textDecoration: 'none',
                marginBottom: '20px',
                transition: 'background 0.2s var(--ease)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Volver al blog
            </Link>

            {/* Breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-jetbrains)',
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.5)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                Blog
              </span>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }} aria-hidden="true">/</span>
              <span
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  fontFamily: 'var(--font-sora)',
                  fontWeight: 600,
                  fontSize: '11px',
                  padding: '4px 10px',
                  borderRadius: '999px',
                }}
              >
                {post.cat}
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.75rem,4vw,3rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: '#fff',
                textShadow: '0 1px 4px rgba(0,0,0,0.45)',
                marginBottom: '20px',
              }}
            >
              {post.title}
            </h1>

            <div
              style={{
                display: 'flex',
                gap: '16px',
                fontFamily: 'var(--font-jetbrains)',
                fontSize: '12px',
                color: 'rgba(255,255,255,0.55)',
                letterSpacing: '0.04em',
              }}
            >
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime} de lectura</span>
            </div>
          </div>
        </section>

        {/* Body */}
        <section style={{ background: '#fff', paddingBlock: 'clamp(56px,7vw,80px)' }}>
          <div className="container-sil" style={{ maxWidth: '680px' }}>
            <p
              style={{
                fontSize: 'clamp(16px,1.2vw,18px)',
                color: 'var(--ink)',
                lineHeight: 1.75,
                fontWeight: 500,
                marginBottom: '32px',
                borderLeft: '3px solid var(--yellow)',
                paddingLeft: '20px',
              }}
            >
              {post.excerpt}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {renderBody(post.body)}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            background: 'var(--light)',
            borderTop: '1px solid var(--line)',
            paddingBlock: 'clamp(48px,6vw,72px)',
            textAlign: 'center',
          }}
        >
          <div className="container-sil" style={{ maxWidth: '560px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 'clamp(1.35rem,2.4vw,1.75rem)',
                color: 'var(--dark)',
                letterSpacing: '-0.02em',
                marginBottom: '12px',
              }}
            >
              ¿Querés aplicar esto en tu operación?
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--ink-soft)', lineHeight: 1.65, marginBottom: '24px' }}>
              Hacemos un diagnóstico inicial sin costo. En 30 minutos te decimos qué mejorar primero.
            </p>
            <a href="/contacto" className="btn btn-primary">
              Agendar diagnóstico gratuito
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}

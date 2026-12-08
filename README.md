# SIL — Soluciones Industriales y Logísticas

Sitio web institucional de SIL, consultora especializada en logística y procesos operativos para PyMEs argentinas.

## Stack

- **Framework:** Next.js 15 (App Router)
- **Estilos:** Tailwind CSS 4 + CSS Custom Properties
- **Animaciones:** Framer Motion 11
- **Email:** Resend
- **Deploy:** Hostinger (Node.js)

## Setup local

```bash
# 1. Clonar e instalar
npm install

# 2. Variables de entorno
cp .env.example .env.local
# Completar RESEND_API_KEY, CONTACT_TO_EMAIL y CONTACT_FROM_EMAIL en .env.local

# 3. Correr en desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Variables de entorno necesarias

| Variable | Descripción | Obligatoria |
|----------|-------------|-------------|
| `RESEND_API_KEY` | API key de Resend para emails | Sí |
| `CONTACT_TO_EMAIL` | Casilla que recibe los mensajes del formulario | Sí |
| `CONTACT_FROM_EMAIL` | Remitente (dominio verificado en Resend) | Sí |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número de WhatsApp sin `+` | No (default incluido) |
| `NEXT_PUBLIC_SITE_URL` | URL base del sitio | Para producción |

## Deploy

Hosting Node.js de Hostinger. Cargar las variables de entorno en hPanel (ver `.env.example`).

```bash
npm ci
npm run build
npm run start -- -p $PORT   # Hostinger provee $PORT; no hardcodear puertos
```

Si falta alguna variable del formulario, el build igual funciona: `/api/contact` responde 500 y registra en el log del servidor cuál falta.

## Estructura principal

```
src/
  app/          # Páginas y API routes (Next.js App Router)
  components/   # Componentes React
  lib/          # Utilidades y datos
  types/        # TypeScript types
  content/blog/ # Artículos MDX
public/
  llms.txt      # GEO: indexación por LLMs (ChatGPT, Perplexity, etc.)
```

## Contacto

- Email: contacto@silsolucionesindustriales.com
- Instagram: [@sil.solucionesindustriales](https://instagram.com/sil.solucionesindustriales)
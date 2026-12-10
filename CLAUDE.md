# SIL — Soluciones Industriales y Logísticas

## Project overview
Production website for SIL, an Argentine industrial and logistics consulting firm.
Stack: Next.js 15 (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion 11 + Resend

## Skills available (read before starting ANY task)
- `sil-design-system` — CSS tokens, components, glass effects, motion variants. Read for ANY component work.
- `sil-nextjs-patterns` — App Router patterns, Server/Client components, API routes. Read when creating files.
- `sil-seo-geo` — Metadata, JSON-LD schemas, llms.txt. Read before any page or SEO work.
- `sil-blog-mdx` — Blog content, MDX, editorial tone. Read before writing any content.

**Always read the relevant skill before writing code. Never skip this.**

## Non-negotiable rules

### NEVER
- Use `#FFC801` as text on white/light backgrounds → WCAG AA fail (2.8:1 ratio). Use `#B58D00` instead.
- Add `'use client'` unless you need: useState, useEffect, event handlers, browser APIs, or Framer Motion
- Use `<img>` → always `next/image` with explicit width + height
- Load fonts via `<link>` → always `next/font/google`
- Redefine types already in `src/types/index.ts`
- Use colors not in the design system tokens

### ALWAYS
- `min-height: 44px` on ALL interactive elements (Apple HIG touch target)
- Focus ring: `:focus-visible { box-shadow: 0 0 0 2px #FFC801, 0 0 0 4px #172B36; }`
- Text shadow on glass: `text-shadow: 0 1px 4px rgba(0,0,0,0.45), 0 0 16px rgba(0,0,0,0.20)`
- Wrap Framer Motion with `useReducedMotion()` — never animate without this check
- `viewport={{ once: true, margin: "-60px" }}` on all `whileInView` calls
- Reduced motion: `variants={safeVariants(fadeUp, reduced)}` (from `src/lib/motion.ts`) — NEVER `variants={reduced ? undefined : fadeUp}`. The server always renders the `hidden` state; dropping variants on the client leaves content invisible (opacity 0) for reduced-motion users. For inline `initial`/`animate`, keep them identical and pass `transition={reduced ? instantTransition : …}`. Disable CSS keyframe loops with a `@media (prefers-reduced-motion: reduce)` rule, not a JS branch.
- TypeScript for everything — no `any` types

## Folder structure
```
src/
  app/                    ← Next.js App Router
    globals.css           ← SIL design tokens (NOT Next.js defaults)
    layout.tsx            ← Fonts, metadata, JSON-LD
    page.tsx              ← Homepage
    servicios/[slug]/     ← 6 service pages
    acerca-de/            
    casos/                
    blog/[slug]/          
    contacto/             
    recursos/[slug]/      ← Lead magnet landings
    api/contact/          ← Resend email handler
    api/lead-magnet/      
    sitemap.ts            
    robots.ts             
  components/
    layout/               ← Navbar, Footer, WhatsAppFAB
    sections/             ← Hero, Services, Problems, About, HowWeWork, CTABand, BlogPreview
    ui/                   ← Modal, Toast
  lib/
    motion.ts             ← Framer Motion variants (fadeInUp, stagger, etc.)
    services-data.ts      ← Service modal content
    about-data.ts         ← About modal content
  types/
    index.ts              ← Shared TypeScript types
  content/
    blog/                 ← MDX files
public/
  llms.txt                ← GEO machine-readable summary
```

## Environment variables
```bash
RESEND_API_KEY=re_xxxxxxxxxxxx
NEXT_PUBLIC_WHATSAPP_NUMBER=543364688954
NEXT_PUBLIC_SITE_URL=https://silsolucionesindustriales.com
```

## Build order — follow exactly
1. `globals.css` + `tailwind.config.ts` (tokens first, everything depends on these)
2. `src/types/index.ts` + `src/lib/motion.ts` + `src/lib/services-data.ts`
3. `src/app/layout.tsx` (fonts, metadata, JSON-LD schema)
4. `components/ui/Toast.tsx` + `components/ui/Modal.tsx`
5. `components/layout/Navbar.tsx` + `Footer.tsx` + `WhatsAppFAB.tsx`
6. All `components/sections/` in order: Hero → Services → Problems → About → HowWeWork → CTABand → BlogPreview
7. `src/app/page.tsx` (assembles all sections)
8. `src/app/api/contact/route.ts`
9. All other pages
10. `sitemap.ts` + `robots.ts` + `public/llms.txt`

## Design source
Primary design: `design/Homepage.html` (Claude Design handoff; gitignored, local only).
Recreate pixel-perfectly. Every CSS value in that file is intentional — no approximations.

## Business data
- Email: contacto@silsolucionesindustriales.com  
- WhatsApp: https://wa.me/543364688954  
- Phone: +54 9 336 468-8954  
- Address: Balcarce 290, San Nicolás de los Arroyos, Buenos Aires, Argentina  
- Instagram: @sil.solucionesindustriales  
- Founder: Martín González Ragolía, Ingeniero Industrial
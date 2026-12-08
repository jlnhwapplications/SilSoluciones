// SIL Shared TypeScript Types
// All types used across the project defined here once.

export interface NavLink {
  label: string
  href: string
}

export interface Stat {
  number: string
  label: string
  suffix?: string
}

export interface Problem {
  icon: string
  title: string
  body: string
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  image?: string
}

export interface TimelineStep {
  stepNumber: string
  timeLabel: string
  title: string
  bullets: [string, string, string]
}

/** Stable identifier for each service. Also used as the URL slug. */
export type ServiceId =
  | 'control-stock'
  | 'diseno-depositos'
  | 'kpi-indicadores'
  | 'estructuras-procesos'
  | 'planificacion-logistica'
  | 'implementacion-5s'
  | 'patentamiento'

export interface ServiceMetric {
  value: string
  label: string
}

export interface Service {
  id: ServiceId
  number: string
  title: string
  description: string
  eyebrow: string
  lead: string
  bullets: string[]
  deliverables: string[]
  metric?: ServiceMetric
  duration?: string
  slug: ServiceId
  timeline?: TimelineStep[]
}

/** A client logo shipped in public/images/clientes/. PNGs with baked-in backgrounds. */
export interface ClientLogoAsset {
  /** File name inside public/images/clientes/ */
  file: string
  /** Intrinsic pixel width */
  width: number
  /** Intrinsic pixel height */
  height: number
  /** Rendered height in px (optical normalization). Never above the intrinsic height. */
  displayHeight: number
}

/**
 * A case-study result. Four shapes:
 * - delta: '+80%' / '−13%' (both directions are improvements)
 * - absolute: '100%' (no trend glyph)
 * - beforeAfter: '56%' → '99%'
 */
export type CaseMetric =
  | { kind: 'delta'; label: string; direction: 'up' | 'down'; value: string }
  | { kind: 'absolute'; label: string; value: string }
  | { kind: 'beforeAfter'; label: string; before: string; after: string }

export interface CaseStudy {
  id: string
  company: string
  logo: ClientLogoAsset
  deliverables: string[]
  metrics: CaseMetric[]
  relatedServices: ServiceId[]
}

export interface BlogPost {
  slug: string
  title: string
  seoTitle?: string
  date: string
  lastModified?: string
  category: BlogCategory
  excerpt: string
  readingTime: number
  keywords?: string[]
  leadMagnet?: string
  relatedServices?: string[]
}

export type BlogCategory =
  | 'Gestión de Stock'
  | 'Logística'
  | 'Metodología 5S'
  | 'KPIs'
  | 'Procesos'

export interface LeadMagnet {
  slug: string
  title: string
  description: string
  benefits: string[]
  fileName: string
}

export interface FAQ {
  question: string
  answer: string
}

export interface ContactFormData {
  name: string
  company: string
  email: string
  phone?: string
  topic?: string
  message: string
  leadMagnetOptIn?: boolean
}

/** Payload sent to /api/contact: form data + anti-spam signals. */
export interface ContactSubmission extends ContactFormData {
  /** Honeypot — must stay empty. Bots that fill every input reveal themselves. */
  website?: string
  /** Epoch ms when the form was rendered on the client (timing check). */
  renderedAt?: number
}

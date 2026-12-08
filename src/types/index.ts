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

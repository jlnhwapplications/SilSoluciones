import type { Metadata } from 'next'

// page.tsx is a Client Component (form state), so it cannot export metadata.
// This server layout supplies it; the root template appends the site name.
export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Solicitá un diagnóstico de tu operación. Bases en San Nicolás de los Arroyos (Buenos Aires) y Rosario (Santa Fe).',
  alternates: { canonical: 'https://silsolucionesindustriales.com/contacto' },
  openGraph: {
    title: 'Contacto | SIL — Soluciones Industriales y Logísticas',
    description: 'Solicitá un diagnóstico de tu operación.',
    url: 'https://silsolucionesindustriales.com/contacto',
  },
}

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return children
}

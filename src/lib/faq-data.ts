import type { FAQ } from '../types'

// Rendered by components/sections/FAQ.tsx and serialized as FAQPage JSON-LD in app/page.tsx.
// Keep the visible text and the schema text identical: edit only here.
export const faqs: FAQ[] = [
  {
    question: '¿Cuánto dura un proyecto de consultoría?',
    answer:
      'Los proyectos de SIL duran entre 8 y 16 semanas según el servicio. El plazo exacto depende del alcance, del tamaño de la operación y de la disponibilidad del equipo, y se define en el diagnóstico inicial.',
  },
  {
    question: '¿Trabajan fuera de San Nicolás de los Arroyos?',
    answer:
      'Sí. SIL tiene base en San Nicolás de los Arroyos (Buenos Aires) y en Rosario (Santa Fe), y trabaja habitualmente en todo el corredor industrial del norte bonaerense y el sur de Santa Fe. También toma proyectos en el resto del país y coordina las visitas a planta en bloques para que el traslado no encarezca el trabajo.',
  },
  {
    question: '¿Pueden ayudarme a patentar un producto o mecanismo?',
    answer:
      'Sí. Acompañamos todo el proceso de registro de modelos de utilidad y diseños industriales ante el INPI: desde la evaluación inicial y la documentación técnica hasta la presentación y el seguimiento del trámite.',
  },
]

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

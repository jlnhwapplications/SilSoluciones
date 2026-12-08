import type { Service } from '../types'

// Single source of truth for every service. Components select services by `id`,
// never by array position.
//
// No per-service duration, on purpose. Week counts were removed because the real
// duration depends on scope and is set during the diagnóstico inicial. The FAQ
// ("entre 8 y 16 semanas") is the single source of truth for project length.
// This matters most for Patentamiento: the INPI filing timeline is outside SIL's
// control, and a week count would read as a promise of a granted patent.
export const services: Service[] = [
  {
    id: 'control-stock',
    slug: 'control-stock',
    number: '01',
    title: 'Control y orden de stock',
    eyebrow: 'Control de stock',
    description: 'Optimizamos tu inventario para eliminar quiebres de stock y excesos que inmovilizan capital.',
    lead: 'Tu inventario debe reflejar lo que pasa en el depósito — no lo que figura en la planilla del lunes pasado. Diseñamos sistemas de control físico y digital que cierran la brecha.',
    bullets: [
      'Conteo cíclico y auditorías por zona, no inventarios anuales gigantes.',
      'Codificación y rotulado de ubicaciones — cada SKU en un lugar único.',
      'Procedimientos de recepción, picking y despacho documentados.',
      'KPIs de exactitud de inventario y faltantes con tablero semanal.',
    ],
    deliverables: [
      'Conteo cíclico',
      'Codificación',
      'Procedimiento',
      'Tablero de confiabilidad (%)',
    ],
    timeline: [
      {
        stepNumber: '01',
        timeLabel: 'DÍA 0 · SETUP',
        title: 'Diagnóstico Inicial',
        bullets: ['Relevamiento físico de depósito y registros', 'Auditoría de diferencias de inventario', 'Fotografía de situación actual'],
      },
      {
        stepNumber: '02',
        timeLabel: 'SEMANA 1–2',
        title: 'Clasificación y Segmentación',
        bullets: ['Análisis ABC/XYZ de productos', 'Cálculo de puntos de reorden', 'Definición de stock de seguridad'],
      },
      {
        stepNumber: '03',
        timeLabel: 'SEMANA 3–5',
        title: 'Implementación y Ajuste',
        bullets: ['Puesta en marcha de conteos cíclicos', 'Carga de KPIs en sistema', 'Ajuste de registros y etiquetado'],
      },
      {
        stepNumber: '04',
        timeLabel: 'SEMANA 6–8',
        title: 'Tableros y Cierre',
        bullets: ['Dashboard de stock en tiempo real', 'Capacitación del equipo responsable', 'Entrega de manual de procedimientos'],
      },
    ],
  },
  {
    id: 'diseno-depositos',
    slug: 'diseno-depositos',
    number: '02',
    title: 'Diseño de depósitos y naves',
    eyebrow: 'Layout y flujos',
    description: 'Layouts industriales pensados para flujos reales: recepción, almacenaje, picking y despacho sin cuellos de botella.',
    lead: 'Un layout bien pensado es la primera ventaja logística que podés tener. Mapeamos los flujos reales de tu operación y diseñamos un layout que los acompaña.',
    bullets: [
      'Análisis de flujo: recepción → almacenaje → picking → despacho.',
      'Zonificación por rotación (ABC) y por familia de producto.',
      'Dimensionamiento de rack, pasillos y zonas de buffer.',
      'Plano entregable + plan de mudanza por etapas.',
    ],
    deliverables: [
      'Plano real y de flujos',
      'Zonificación',
      'Plan de mudanza',
      'Señalética',
    ],
    timeline: [
      {
        stepNumber: '01',
        timeLabel: 'DÍA 0 · SETUP',
        title: 'Mapeo de Flujos',
        bullets: ['Value Stream Mapping del estado actual', 'Entrevistas con operarios y supervisores', 'Registro de tiempos y distancias recorridas'],
      },
      {
        stepNumber: '02',
        timeLabel: 'SEMANA 1–2',
        title: 'Diseño de Layout',
        bullets: ['Plano optimizado de planta y depósito', 'Rutas de picking de alta eficiencia', 'Señalética y gestión visual propuesta'],
      },
      {
        stepNumber: '03',
        timeLabel: 'SEMANA 3–4',
        title: 'Implementación',
        bullets: ['Cambios físicos de layout y señalética', 'Prueba piloto con equipo operativo', 'Ajustes finos según retroalimentación'],
      },
      {
        stepNumber: '04',
        timeLabel: 'SEMANA 5–6',
        title: 'Medición y Cierre',
        bullets: ['KPIs de distancias y tiempos de ciclo', 'Comparativo antes/después documentado', 'Procedimientos estándar entregados'],
      },
    ],
  },
  {
    id: 'kpi-indicadores',
    slug: 'kpi-indicadores',
    number: '03',
    title: 'Definición de KPI e indicadores',
    eyebrow: 'Gestión por datos',
    description: 'Lo que no se mide no se mejora. Definimos tableros operativos accionables para tu equipo y dirección.',
    lead: 'Definimos un set mínimo de indicadores que tu equipo entiende y puede mover. Sin tableros decorativos.',
    bullets: [
      'KPIs operativos por área: depósito, logística, producción.',
      'Definición de metas realistas según tu base histórica.',
      'Tableros para mandos medios y para dirección — distintos.',
      'Rutina semanal de revisión con el equipo (15 minutos).',
    ],
    deliverables: [
      'Árbol de KPI',
      'Fichas por indicador',
      'Tablero',
      'Rutina de revisión',
    ],
    metric: { value: '+12', label: 'KPI' },
    timeline: [
      {
        stepNumber: '01',
        timeLabel: 'DÍA 0 · SETUP',
        title: 'Relevamiento Estratégico',
        bullets: ['Reunión de objetivos con dirección', 'Inventario de fuentes de datos disponibles', 'Entrevistas a líderes de área clave'],
      },
      {
        stepNumber: '02',
        timeLabel: 'SEMANA 1–2',
        title: 'Diseño de Indicadores',
        bullets: ['Definición de KPIs operativos y estratégicos', 'Fichas de cada indicador (fórmula, meta, frecuencia)', 'Validación con los responsables de área'],
      },
      {
        stepNumber: '03',
        timeLabel: 'SEMANA 3–4',
        title: 'Construcción de Tableros',
        bullets: ['Tableros físicos de gestión visual en planta', 'Versión digital y automatización de datos', 'Prueba y ajuste con datos reales'],
      },
      {
        stepNumber: '04',
        timeLabel: 'SEMANA 5',
        title: 'Lanzamiento y Capacitación',
        bullets: ['Presentación a todo el equipo de gestión', 'Rutinas de revisión semanal instauradas', 'Cierre con guía de uso y mantenimiento'],
      },
    ],
  },
  {
    id: 'estructuras-procesos',
    slug: 'estructuras-procesos',
    number: '04',
    title: 'Estructuras y procesos operativos',
    eyebrow: 'Organización',
    description: 'Organigramas funcionales, roles claros y procedimientos documentados que sobreviven al cambio de personal.',
    lead: 'Roles claros, responsabilidades escritas y procedimientos que sobreviven al cambio de personal. Tu operación deja de depender de “saberes en la cabeza”.',
    bullets: [
      'Organigrama funcional con responsabilidades por puesto.',
      'Procedimientos críticos documentados (POE).',
      'Matriz de delegación y escalamiento.',
      'Inducción para nuevos ingresos.',
    ],
    deliverables: [
      'Organigrama y descripción de puestos',
      'Procedimientos críticos (POE)',
      'Matriz de delegación y escalamiento',
      'Inducción para nuevos ingresos',
    ],
    metric: { value: '+22%', label: 'Eficiencia operativa' },
    timeline: [
      {
        stepNumber: '01',
        timeLabel: 'DÍA 0 · SETUP',
        title: 'Diagnóstico de Desperdicios',
        bullets: ['Mapeo de MUDA en procesos críticos', 'Cronometraje y análisis de tiempos', 'Análisis de causa raíz (5 Porqués, Ishikawa)'],
      },
      {
        stepNumber: '02',
        timeLabel: 'SEMANA 1–3',
        title: 'Evento Kaizen',
        bullets: ['Equipo multidisciplinario de mejora', 'Implementación de mejoras rápidas de alto impacto', 'Piloto medido y validado en campo'],
      },
      {
        stepNumber: '03',
        timeLabel: 'SEMANA 4–6',
        title: 'Estandarización',
        bullets: ['Redacción de SOPs del nuevo método', 'Lecciones de un punto para cada mejora', 'Gestión visual implementada en piso'],
      },
      {
        stepNumber: '04',
        timeLabel: 'SEMANA 7–8',
        title: 'Plan de Continuidad',
        bullets: ['Tablero de seguimiento de indicadores', 'Plan kaizen a 90 días con responsables', 'Cierre con informe de resultados obtenidos'],
      },
    ],
  },
  {
    id: 'planificacion-logistica',
    slug: 'planificacion-logistica',
    number: '05',
    title: 'Planificación logística',
    eyebrow: 'Distribución',
    description: 'Analizamos tu operación de punta a punta, junto con tus metas y objetivos, para planificar la logística y obtener los mejores resultados.',
    lead: 'Ruteo, ventanas de despacho y consolidación de carga. Menos kilómetros muertos, menos costo por unidad entregada.',
    bullets: [
      'Análisis de costos logísticos por canal y por cliente.',
      'Ruteo y consolidación con criterios definidos.',
      'Ventanas de despacho coordinadas con producción y ventas.',
      'Indicadores de servicio (OTIF) y de costo por entrega.',
      'Plan de mantenimiento preventivo de equipos y flota.',
    ],
    deliverables: [
      'Análisis de costos logísticos',
      'Ruteo y consolidación de cargas',
      'Ventanas de despacho',
      'Indicadores OTIF y costo por entrega',
      'Mantenimiento preventivo',
    ],
  },
  {
    id: 'implementacion-5s',
    slug: 'implementacion-5s',
    number: '06',
    title: 'Implementación de herramientas 5S',
    eyebrow: 'Orden y limpieza',
    description: 'Orden, limpieza y disciplina operativa sin frenar la producción. Talleres con tu equipo en su propio espacio.',
    lead: 'Orden, limpieza y disciplina operativa sin frenar la producción. Talleres con tu equipo en su propio espacio.',
    bullets: [
      'Diagnóstico inicial y plan de implementación por sector.',
      'Talleres prácticos con el equipo operativo — no aula.',
      'Auditorías de seguimiento periódicas.',
      'Estándares visuales para sostener el orden en el tiempo.',
    ],
    deliverables: [
      'Capacitación en planta',
      'Auditorías 5S',
      'Listado de estandarización',
    ],
    timeline: [
      {
        stepNumber: '01',
        timeLabel: 'DÍA 0 · SETUP',
        title: 'Diagnóstico y Fotografía',
        bullets: ['Auditoría visual de cada área de trabajo', 'Fotografía completa de situación actual', 'Puntuación inicial por zona (check 5S)'],
      },
      {
        stepNumber: '02',
        timeLabel: 'SEMANA 1–3',
        title: 'Seiri + Seiton',
        bullets: ['Eliminación de elementos innecesarios', 'Un lugar para cada cosa y cada cosa en su lugar', 'Talleres de sensibilización con el personal'],
      },
      {
        stepNumber: '03',
        timeLabel: 'SEMANA 4–7',
        title: 'Seiso + Seiketsu',
        bullets: ['Limpieza profunda y sistemática por área', 'Estándares visuales y cartillas de limpieza', 'Primeras auditorías internas de sostenimiento'],
      },
      {
        stepNumber: '04',
        timeLabel: 'SEMANA 8–10',
        title: 'Shitsuke y Auditores',
        bullets: ['Formación de auditores internos 5S', 'Rutinas semanales de inspección instauradas', 'Cierre con comparativo fotográfico final'],
      },
    ],
  },
  {
    id: 'patentamiento',
    slug: 'patentamiento',
    number: '07',
    title: 'Patentamiento de modelos de utilidad y diseños industriales',
    eyebrow: 'Propiedad industrial',
    description: 'Te acompañamos a proteger tus desarrollos. Preparamos la documentación técnica y gestionamos la presentación de modelos de utilidad y diseños industriales ante el INPI.',
    lead: 'Acompañamos todo el proceso de registro de modelos de utilidad y diseños industriales ante el INPI: desde la evaluación inicial y la documentación técnica hasta la presentación y el seguimiento del trámite.',
    bullets: [
      'Búsqueda de antecedentes antes de invertir en el trámite.',
      'Memoria descriptiva redactada a partir de tu desarrollo.',
      'Planos técnicos según los requisitos del INPI.',
      'Presentación y seguimiento del expediente ante el INPI.',
    ],
    deliverables: [
      'Búsqueda de antecedentes',
      'Memoria descriptiva',
      'Planos técnicos',
      'Presentación y seguimiento ante INPI',
    ],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}

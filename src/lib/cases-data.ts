import type { CaseStudy } from '../types'

// Real client engagements. Content supplied by SIL — do not add sector, company size,
// duration, dates, quotes or testimonials that were not provided.
// Negative values use the real minus sign U+2212 (−), not a hyphen.
export const cases: CaseStudy[] = [
  {
    id: 'pontec',
    company: 'Pontec S.A.',
    logo: { file: 'logo-pontec.png', width: 129, height: 52, displayHeight: 40 },
    deliverables: [
      'Layout de la nueva nave de 2.000 m²',
      'Zonas separadas para la preparación minorista y la mayorista',
      'Selección de sistemas de almacenamiento y equipos de movimiento',
      'Depósito preparado para WMS',
    ],
    metrics: [
      { kind: 'delta', label: 'Capacidad de almacenamiento', direction: 'up', value: '+80%' },
      { kind: 'delta', label: 'Tiempo de preparación de pedidos', direction: 'down', value: '−13%' },
    ],
    relatedServices: ['diseno-depositos'],
  },
  {
    id: 'alimentos-zyma',
    company: 'Alimentos Zyma',
    logo: { file: 'logo-zyma.png', width: 100, height: 63, displayHeight: 48 },
    deliverables: [
      'Layout codificado y rotulado',
      'Datos maestros de artículos parametrizados',
      'Picking guiado por sistema (SAP B1 + Produmex Scan)',
      'Trazabilidad por lote',
    ],
    metrics: [
      { kind: 'delta', label: 'Tiempo de preparación de pedidos', direction: 'down', value: '−15%' },
      { kind: 'absolute', label: 'Posiciones gestionadas por sistema', value: '100%' },
    ],
    relatedServices: ['control-stock', 'kpi-indicadores'],
  },
  {
    id: 'pronto-equipamientos',
    company: 'Pronto Equipamientos',
    logo: { file: 'logo-pronto.png', width: 181, height: 58, displayHeight: 34 },
    deliverables: [
      'Mudanza a una nave de 1.400 m² sin detener la operación',
      'Nuevo layout y procesos estandarizados',
      'Definición de roles del equipo',
      'Optimización de rutas de distribución',
    ],
    metrics: [
      { kind: 'beforeAfter', label: 'Confiabilidad de inventario', before: '56%', after: '99%' },
      { kind: 'delta', label: 'Tiempo de preparación de pedidos', direction: 'down', value: '−22%' },
    ],
    relatedServices: ['diseno-depositos', 'estructuras-procesos', 'planificacion-logistica'],
  },
  {
    id: 'dipal-san-nicolas',
    company: 'DIPAL San Nicolás',
    logo: { file: 'logo-dipal.png', width: 225, height: 66, displayHeight: 34 },
    deliverables: [
      'Implementación de 5S en el depósito y las cámaras de frío',
      'Sectorización y codificación de posiciones',
      'Gestión FEFO',
      'Registro de lotes y vencimientos desde la recepción',
    ],
    metrics: [
      { kind: 'delta', label: 'Mermas por vencimiento', direction: 'down', value: '−6%' },
      { kind: 'delta', label: 'Movimientos internos por rotación', direction: 'down', value: '−18%' },
    ],
    relatedServices: ['implementacion-5s', 'control-stock'],
  },
]

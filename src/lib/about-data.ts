import type { Stat, Problem, TeamMember } from '../types'

export const stats: Stat[] = [
  { number: '+50', label: 'empresas asesoradas', suffix: '' },
  { number: '+200', label: 'proyectos completados', suffix: '' },
  { number: '98', label: 'de clientes satisfechos', suffix: '%' },
  { number: '+10', label: 'años de experiencia', suffix: '' },
]

export const problems: Problem[] = [
  {
    icon: 'package-x',
    title: 'Roturas de stock frecuentes',
    body: 'Perdés ventas y clientes porque nunca sabés exactamente qué tenés en el depósito.',
  },
  {
    icon: 'clock-alert',
    title: 'Tiempos de picking altos',
    body: 'Tu equipo pierde horas buscando productos en un depósito desorganizado.',
  },
  {
    icon: 'trending-down',
    title: 'Capital inmovilizado',
    body: 'Exceso de stock en algunos ítems y faltante en otros drena tu flujo de caja.',
  },
  {
    icon: 'chart-no-axes-combined',
    title: 'Decisiones sin datos',
    body: 'Gerenciás a intuición porque no tenés indicadores claros ni tableros de control.',
  },
  {
    icon: 'repeat',
    title: 'Problemas que se repiten',
    body: 'Resolvés el mismo problema una y otra vez porque no hay procesos estandarizados.',
  },
  {
    icon: 'users-x',
    title: 'Equipo sin metodología',
    body: 'Cada operario trabaja a su manera y los resultados son inconsistentes.',
  },
]

export const team: TeamMember[] = [
  {
    name: 'Martín González Ragolía',
    role: 'Fundador & Director — Ingeniero Industrial',
    bio: 'Ingeniero Industrial con más de 10 años de experiencia en optimización de operaciones industriales y logísticas en la región de Buenos Aires. Especialista en Lean Manufacturing, gestión de inventarios y mejora continua.',
  },
]

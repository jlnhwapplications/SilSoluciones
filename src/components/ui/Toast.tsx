'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { toastVariants, safeVariants } from '@/src/lib/motion'

export type ToastType = 'success' | 'error' | 'info'

export interface ToastProps {
  id: string
  message: string
  type?: ToastType
  duration?: number
  onDismiss: (id: string) => void
}

const icons: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  info: 'i',
}

const colors: Record<ToastType, { bg: string; icon: string }> = {
  success: { bg: 'var(--petrol)', icon: 'var(--yellow)' },
  error: { bg: '#7C1D1D', icon: '#FCA5A5' },
  info: { bg: 'var(--dark)', icon: 'var(--surface)' },
}

export function Toast({ id, message, type = 'info', duration = 4000, onDismiss }: ToastProps) {
  const reduced = useReducedMotion()

  useEffect(() => {
    const t = setTimeout(() => onDismiss(id), duration)
    return () => clearTimeout(t)
  }, [id, duration, onDismiss])

  const { bg, icon } = colors[type]

  return (
    <motion.div
      layout
      role="status"
      aria-live="polite"
      variants={safeVariants(toastVariants, reduced)}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{ background: bg }}
      className="flex items-center gap-3 min-w-[280px] max-w-sm w-full px-4 py-3 rounded-2xl shadow-lg"
    >
      <span
        aria-hidden="true"
        style={{ color: icon, background: 'rgba(255,255,255,0.12)' }}
        className="flex-none w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-sora"
      >
        {icons[type]}
      </span>
      <p className="flex-1 text-white text-sm leading-snug font-inter">{message}</p>
      <button
        onClick={() => onDismiss(id)}
        aria-label="Cerrar notificación"
        style={{ minHeight: '44px', minWidth: '44px' }}
        className="flex-none flex items-center justify-center text-white/50 hover:text-white transition-colors rounded-full"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      </button>
    </motion.div>
  )
}

// ── Toast container — render this once at the root ────────────────────────────

export interface ToastItem {
  id: string
  message: string
  type?: ToastType
  duration?: number
}

interface ToastContainerProps {
  toasts: ToastItem[]
  onDismiss: (id: string) => void
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      aria-label="Notificaciones"
      className="fixed bottom-6 right-4 z-[9999] flex flex-col gap-2 items-end pointer-events-none"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto">
            <Toast {...t} onDismiss={onDismiss} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}

// ── useToast hook ─────────────────────────────────────────────────────────────

import { useState, useCallback } from 'react'

let counter = 0

export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const toast = useCallback((message: string, type: ToastType = 'info', duration = 4000) => {
    const id = `toast-${++counter}`
    setToasts((prev) => [...prev, { id, message, type, duration }])
  }, [])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return { toasts, toast, dismiss }
}

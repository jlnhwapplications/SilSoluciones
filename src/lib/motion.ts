import type { Variants, Transition } from 'framer-motion'

// Shared easing — matches CSS --ease token
export const ease = [0.22, 1, 0.36, 1] as const

export const defaultTransition: Transition = {
  duration: 0.6,
  ease,
}

// Fade up — primary scroll-reveal variant
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
}

// Fade in — for elements that shouldn't move
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease },
  },
}

// Fade in from left
export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
}

// Fade in from right
export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
}

// Scale up — for cards and modals
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: defaultTransition,
  },
}

// Stagger container — wrap children that stagger
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

// Stagger container with longer delay between items
export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

// Modal overlay
export const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

// Modal panel slide up
export const modalVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease },
  },
  exit: {
    opacity: 0,
    y: 24,
    scale: 0.97,
    transition: { duration: 0.25, ease },
  },
}

// Toast notification
export const toastVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3, ease },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
}

// ── Reduced motion ────────────────────────────────────────────────────────────
//
// useReducedMotion() is null during server rendering, so the HTML always ships
// each element's `hidden` state (opacity: 0). React does not patch style
// mismatches on hydration, so the client must still drive every element to
// `visible`. NEVER pass `variants={undefined}` for reduced motion: nothing
// would animate and the server's opacity: 0 would stick, hiding the content.
//
// Instead keep the same states and drop the timing: framer skips a
// { duration: 0, delay: 0 } animation and applies the final values at once.

/** Instant transition: no movement, no fade, no stagger. */
export const instantTransition: Transition = {
  duration: 0,
  delay: 0,
  staggerChildren: 0,
  delayChildren: 0,
}

/** Usage: `variants={safeVariants(fadeUp, reduced)}` with `reduced = useReducedMotion()`. */
export function safeVariants(variants: Variants, reduced: boolean | null): Variants {
  if (!reduced) return variants
  const instant: Variants = {}
  for (const [state, target] of Object.entries(variants)) {
    instant[state] = typeof target === 'function' ? target : { ...target, transition: instantTransition }
  }
  return instant
}

// Standard viewport config used on all whileInView calls
export const viewport = { once: true, margin: '-60px' } as const

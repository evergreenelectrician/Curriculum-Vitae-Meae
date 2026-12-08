import type { Transition, Variants } from 'framer-motion'

export const EASE_APPLE = [0.16, 1, 0.3, 1] as const

export const SPRING_TACTILE: Transition = { type: 'spring', stiffness: 400, damping: 25 }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_APPLE } },
}

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
})

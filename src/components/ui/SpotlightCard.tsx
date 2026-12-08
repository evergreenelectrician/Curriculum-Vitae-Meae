import { motion, type Variants } from 'framer-motion'
import { useRef, type MouseEvent, type ReactNode } from 'react'
import { SPRING_TACTILE } from '../../lib/motion'
import { cn } from '../../lib/cn'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  variants?: Variants
}

export function SpotlightCard({ children, className, variants }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  // Writes CSS variables directly so tracking the cursor never triggers a React render.
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      variants={variants}
      whileHover={{ scale: 1.015 }}
      transition={SPRING_TACTILE}
      className={cn(
        'group avoid-break relative isolate rounded-[28px] border border-line bg-surface will-change-transform',
        className,
      )}
    >
      <div
        aria-hidden
        className="no-print pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 ease-apple group-hover:opacity-100"
        style={{ boxShadow: 'var(--elevation)' }}
      />
      <div
        aria-hidden
        className="spotlight-fill no-print pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div
        aria-hidden
        className="spotlight-ring no-print pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  )
}

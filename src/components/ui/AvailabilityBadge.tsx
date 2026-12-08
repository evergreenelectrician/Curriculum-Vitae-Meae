import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface AvailabilityBadgeProps {
  available: boolean
  label?: string
  detail: ReactNode
}

export function AvailabilityBadge({ available, label, detail }: AvailabilityBadgeProps) {
  return (
    <div className="inline-flex max-w-full items-center whitespace-nowrap gap-2.5 rounded-full border border-line bg-glass py-1.5 pr-4 pl-3 text-[13px] tracking-[-0.005em] backdrop-blur-xl backdrop-saturate-150">
      {available && (
        <span className="relative flex size-2" aria-hidden>
          <motion.span
            className="absolute inset-0 rounded-full bg-available"
            animate={{ scale: [1, 2.8], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
          <span className="relative size-2 rounded-full bg-available" />
        </span>
      )}
      {label && (
        <>
          <span className="font-medium text-fg">{label}</span>
          <span aria-hidden className="h-3 w-px shrink-0 bg-line-strong" />
        </>
      )}
      <span className={label ? 'truncate text-muted' : 'truncate text-fg/80'}>{detail}</span>
    </div>
  )
}

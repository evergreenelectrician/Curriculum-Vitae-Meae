import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'
import { SPRING_TACTILE } from '../../lib/motion'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary'

interface MagneticButtonProps {
  children: ReactNode
  variant?: Variant
  href?: string
  download?: boolean | string
  external?: boolean
  onClick?: () => void
  ariaLabel?: string
  className?: string
  /** How far (0–1) the button follows the cursor. */
  strength?: number
}

const base =
  'relative inline-flex h-12 select-none items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap will-change-transform'

const variants: Record<Variant, string> = {
  primary: 'bg-fg text-bg hover:opacity-90',
  secondary: 'border border-line-strong bg-glass text-fg backdrop-blur-xl backdrop-saturate-150 hover:border-fg/30',
}

export function MagneticButton({
  children,
  variant = 'primary',
  href,
  download,
  external,
  onClick,
  ariaLabel,
  className,
  strength = 0.25,
}: MagneticButtonProps) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, SPRING_TACTILE)
  const y = useSpring(rawY, SPRING_TACTILE)

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    rawX.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    rawY.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const reset = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const shared = {
    className: cn(base, variants[variant], 'transition-[opacity,border-color] duration-300', className),
    style: { x, y },
    onMouseMove: handleMove,
    onMouseLeave: reset,
    whileTap: { scale: 0.96 },
    transition: SPRING_TACTILE,
    'aria-label': ariaLabel,
  }

  if (href) {
    return (
      <motion.a
        {...shared}
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer noopener' : undefined}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button {...shared} type="button" onClick={onClick}>
      {children}
    </motion.button>
  )
}

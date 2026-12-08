import { AnimatePresence, motion } from 'framer-motion'
import { Copy } from 'lucide-react'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { EASE_APPLE } from '../../lib/motion'
import { MagneticButton } from './MagneticButton'

interface CopyEmailButtonProps {
  email: string
  variant?: 'primary' | 'secondary'
  label?: string
}

const swap = {
  initial: { opacity: 0, y: 8, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -8, scale: 0.9 },
  transition: { duration: 0.35, ease: EASE_APPLE },
}

export function CopyEmailButton({ email, variant = 'secondary', label = 'Copy email' }: CopyEmailButtonProps) {
  const { copied, copy } = useCopyToClipboard()

  return (
    <MagneticButton
      variant={variant}
      onClick={() => copy(email)}
      ariaLabel={copied ? 'Email copied to clipboard' : `Copy ${email} to clipboard`}
      className="min-w-[10.5rem]"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {copied ? (
          <motion.span key="copied" className="inline-flex items-center gap-2" {...swap}>
            <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
              <motion.circle
                cx="12"
                cy="12"
                r="9.25"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: EASE_APPLE }}
              />
              <motion.path
                d="M8 12.5l2.75 2.75L16 9.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, delay: 0.2, ease: EASE_APPLE }}
              />
            </svg>
            Copied
          </motion.span>
        ) : (
          <motion.span key="copy" className="inline-flex items-center gap-2" {...swap}>
            <Copy className="size-[18px]" strokeWidth={1.5} aria-hidden />
            {label}
          </motion.span>
        )}
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email copied' : ''}
      </span>
    </MagneticButton>
  )
}

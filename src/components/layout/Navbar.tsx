import { motion } from 'framer-motion'
import { useActiveSection } from '../../hooks/useActiveSection'
import { EASE_APPLE } from '../../lib/motion'
import { NAV_SECTIONS, NAV_SECTION_IDS } from '../../lib/sections'
import { cn } from '../../lib/cn'
import { ThemeToggle } from '../ui/ThemeToggle'

interface NavbarProps {
  initials: string
}

export function Navbar({ initials }: NavbarProps) {
  const active = useActiveSection(NAV_SECTION_IDS)

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.6, ease: EASE_APPLE }}
      className="no-print fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        aria-label="Primary"
        className="flex items-center gap-1 rounded-full border border-line bg-glass p-1.5 shadow-[0_8px_32px_-12px_rgb(0_0_0/0.18)] backdrop-blur-2xl backdrop-saturate-150"
      >
        <a
          href="#top"
          aria-label="Back to top"
          className="hidden h-9 items-center rounded-full px-3 text-[13px] font-semibold tracking-[-0.02em] text-fg sm:flex"
        >
          {initials}
        </a>
        <span aria-hidden className="mx-1 hidden h-4 w-px bg-line sm:block" />
        <ul className="flex items-center">
          {NAV_SECTIONS.map(({ id, label }) => {
            const isActive = active === id
            return (
              <li key={id} className="relative">
                <a
                  href={`#${id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative z-10 flex h-9 items-center rounded-full px-3 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300 sm:px-4',
                    isActive ? 'text-bg' : 'text-fg/60 hover:text-fg',
                  )}
                >
                  {label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </li>
            )
          })}
        </ul>
        <span aria-hidden className="mx-1 h-4 w-px bg-line" />
        <ThemeToggle />
      </nav>
    </motion.header>
  )
}

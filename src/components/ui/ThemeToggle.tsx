import { AnimatePresence, motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { EASE_APPLE, SPRING_TACTILE } from '../../lib/motion'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      transition={SPRING_TACTILE}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative grid size-9 shrink-0 place-items-center rounded-full text-fg/70 transition-colors duration-300 hover:text-fg"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.35, ease: EASE_APPLE }}
          className="grid place-items-center"
        >
          {isDark ? <Sun className="size-[18px]" strokeWidth={1.5} /> : <Moon className="size-[18px]" strokeWidth={1.5} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

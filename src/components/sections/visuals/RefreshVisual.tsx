import { motion } from 'framer-motion'
import { RefreshCw } from 'lucide-react'
import { EASE_APPLE } from '../../../lib/motion'
import { LogoTile } from '../../ui/LogoTile'

const BARS = [0.35, 0.5, 0.42, 0.62, 0.55, 0.78, 0.7, 0.92]

/** Report bars filling in next to a Power BI tile — fast incremental refreshes. */
export function RefreshVisual() {
  return (
    <div aria-hidden className="no-print pointer-events-none relative mt-6 flex items-end gap-4">
      <div className="flex h-24 flex-1 items-end gap-1.5">
        {BARS.map((h, i) => (
          <motion.span
            key={i}
            className="flex-1 origin-bottom rounded-t-md bg-[var(--tint-ink)]"
            style={{ height: `${h * 100}%`, opacity: 0.25 + i * 0.07 }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 + i * 0.06, ease: EASE_APPLE }}
          />
        ))}
      </div>
      <div className="relative">
        <LogoTile src="logos/powerbi.svg" alt="" className="size-14 p-3" />
        <motion.span
          className="absolute -right-2 -bottom-2 grid size-7 place-items-center rounded-full border border-black/[0.06] bg-white text-[var(--tint-ink)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        >
          <RefreshCw className="size-3.5" strokeWidth={1.5} />
        </motion.span>
      </div>
    </div>
  )
}

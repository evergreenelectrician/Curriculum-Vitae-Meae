import { motion } from 'framer-motion'

const WHITE_KEYS = 15
/** White keys that have a black key to their right (C D _ F G A _ pattern). */
const BLACK_AFTER = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12]
/** Order in which white keys light up: a slow rising arpeggio. */
const MELODY = [0, 4, 7, 11, 14, 9, 5, 2]
const STEP = 0.45
const PULSE = 1.2

export function KeysVisual() {
  return (
    <div aria-hidden className="no-print relative mt-8 h-28 select-none md:h-32">
      <div className="flex h-full gap-[3px]">
        {Array.from({ length: WHITE_KEYS }, (_, i) => {
          const order = MELODY.indexOf(i)
          return (
            <div key={i} className="relative flex-1 overflow-hidden rounded-b-lg border border-line bg-white/80 dark:bg-white/[0.14]">
              {order >= 0 && (
                <motion.span
                  className="absolute inset-0 bg-[var(--tint-ink)]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.4, 0] }}
                  transition={{
                    duration: PULSE,
                    delay: order * STEP,
                    repeat: Infinity,
                    repeatDelay: MELODY.length * STEP - PULSE,
                    ease: 'easeOut',
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
      {BLACK_AFTER.map((i) => (
        <span
          key={i}
          className="absolute top-0 h-[58%] w-[3.4%] -translate-x-1/2 rounded-b-md bg-fg/90 dark:bg-black dark:ring-1 dark:ring-white/15"
          style={{ left: `${((i + 1) / WHITE_KEYS) * 100}%` }}
        />
      ))}
    </div>
  )
}

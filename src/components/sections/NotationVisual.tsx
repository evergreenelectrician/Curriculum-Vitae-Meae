import { motion } from 'framer-motion'
import { EASE_APPLE } from '../../lib/motion'

const STAFF_LINES = [0, 1, 2, 3, 4]
const NOTES = [
  { x: 70, line: 3.5 },
  { x: 150, line: 2 },
  { x: 230, line: 2.5 },
  { x: 310, line: 1 },
  { x: 390, line: 1.5 },
  { x: 470, line: 0.5 },
]
const GAP = 14
const TOP = 44

/** A quiet musical staff whose notes rise into place, echoing Gruve's on-stage notation view. */
export function NotationVisual() {
  return (
    <div aria-hidden className="no-print pointer-events-none relative mt-8 md:mt-10">
      <svg viewBox="0 0 540 120" className="w-full text-fg" fill="none">
        {STAFF_LINES.map((i) => (
          <motion.line
            key={i}
            x1="0"
            x2="540"
            y1={TOP + i * GAP}
            y2={TOP + i * GAP}
            stroke="currentColor"
            strokeOpacity={0.12}
            strokeWidth={1}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: i * 0.06, ease: EASE_APPLE }}
          />
        ))}
        {NOTES.map((note, i) => {
          const cy = TOP + note.line * GAP
          return (
            <motion.g
              key={note.x}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.5 + i * 0.08, ease: EASE_APPLE }}
            >
              <ellipse cx={note.x} cy={cy} rx={7} ry={5} transform={`rotate(-20 ${note.x} ${cy})`} fill="currentColor" fillOpacity={0.22} />
              <line x1={note.x + 6.5} x2={note.x + 6.5} y1={cy - 2} y2={cy - 38} stroke="currentColor" strokeOpacity={0.22} strokeWidth={1.25} />
            </motion.g>
          )
        })}
      </svg>
    </div>
  )
}

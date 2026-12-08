import { motion } from 'framer-motion'
import { EASE_APPLE } from '../../../lib/motion'

const STAFF_LINES = [0, 1, 2, 3, 4]
const GAP = 14
const STAVES = [
  { top: 44, notes: [{ x: 70, line: 3.5 }, { x: 150, line: 2 }, { x: 230, line: 2.5 }, { x: 310, line: 1 }, { x: 390, line: 1.5 }, { x: 470, line: 0.5 }] },
  { top: 150, notes: [{ x: 70, line: 1 }, { x: 150, line: 1.5 }, { x: 230, line: 3 }, { x: 310, line: 2.5 }, { x: 390, line: 3.5 }, { x: 470, line: 2 }] },
]

/** Two quiet staves whose notes rise into place, echoing Gruve's on-stage teleprompter view. */
export function NotationVisual() {
  return (
    <div aria-hidden className="no-print pointer-events-none relative mt-8 md:mt-10">
      <svg viewBox="0 0 540 226" className="w-full text-[var(--tint-ink)]" fill="none">
        {STAVES.map((staff, s) => (
          <g key={staff.top} opacity={s === 0 ? 1 : 0.55}>
            {STAFF_LINES.map((i) => (
              <motion.line
                key={i}
                x1="0"
                x2="540"
                y1={staff.top + i * GAP}
                y2={staff.top + i * GAP}
                stroke="currentColor"
                strokeOpacity={0.35}
                strokeWidth={1}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: s * 0.3 + i * 0.06, ease: EASE_APPLE }}
              />
            ))}
            {staff.notes.map((note, i) => {
              const cy = staff.top + note.line * GAP
              return (
                <motion.g
                  key={note.x}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.5 + s * 0.3 + i * 0.08, ease: EASE_APPLE }}
                >
                  <ellipse cx={note.x} cy={cy} rx={7} ry={5} transform={`rotate(-20 ${note.x} ${cy})`} fill="currentColor" fillOpacity={0.75} />
                  <line x1={note.x + 6.5} x2={note.x + 6.5} y1={cy - 2} y2={cy - 38} stroke="currentColor" strokeOpacity={0.75} strokeWidth={1.25} />
                </motion.g>
              )
            })}
          </g>
        ))}
      </svg>
    </div>
  )
}

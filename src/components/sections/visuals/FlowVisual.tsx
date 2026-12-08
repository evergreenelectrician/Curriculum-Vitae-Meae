import { motion } from 'framer-motion'
import { asset } from '../../../lib/asset'
import { EASE_APPLE } from '../../../lib/motion'

const H = 22
const ROOT = { x: 0, y: 36, w: 106, h: 42 }
const NODES = [
  { x: ROOT.x, y: ROOT.y, w: ROOT.w, h: ROOT.h, label: 'Touché' },
  { x: 132, y: 14, w: 76, h: H, label: 'Breakfast' },
  { x: 132, y: 78, w: 76, h: H, label: 'Dinner' },
  { x: 238, y: 0, w: 60, h: H, label: 'Eggs' },
  { x: 238, y: 30, w: 60, h: H, label: 'Coffee' },
  { x: 238, y: 66, w: 60, h: H, label: 'Mains' },
  { x: 238, y: 96, w: 60, h: H, label: 'Dessert' },
]
const EDGES = [
  [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6],
] as const

/** A small menu tree drawing itself in — the "50 pages to one canvas" idea. */
export function FlowVisual() {
  return (
    <div aria-hidden className="no-print pointer-events-none relative mt-6">
      <svg viewBox="0 0 300 120" className="w-full max-w-[22rem] text-[var(--tint-ink)]" fill="none">
        {EDGES.map(([a, b], i) => {
          const from = NODES[a]
          const to = NODES[b]
          const x1 = from.x + from.w
          const y1 = from.y + from.h / 2
          const x2 = to.x
          const y2 = to.y + to.h / 2
          const mid = (x1 + x2) / 2
          return (
            <motion.path
              key={i}
              d={`M${x1} ${y1} C${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`}
              stroke="currentColor"
              strokeOpacity={0.45}
              strokeWidth={1}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 + i * 0.08, ease: EASE_APPLE }}
            />
          )
        })}
        {NODES.map((node, i) => (
          <motion.g
            key={node.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.06, ease: EASE_APPLE }}
            style={{ transformOrigin: `${node.x + node.w / 2}px ${node.y + node.h / 2}px` }}
          >
            {i === 0 ? (
              <>
                <rect x={node.x} y={node.y} width={node.w} height={node.h} rx={12} fill="#fff" stroke="currentColor" strokeOpacity={0.3} />
                <image href={asset('logos/touche.png')} x={node.x + 8} y={node.y + 7} width={node.w - 16} height={node.h - 14} preserveAspectRatio="xMidYMid meet" />
              </>
            ) : (
              <>
                <rect x={node.x} y={node.y} width={node.w} height={node.h} rx={node.h / 2} className="fill-white/90 dark:fill-white/[0.06]" stroke="currentColor" strokeOpacity={0.25} />
                <text x={node.x + node.w / 2} y={node.y + 14.5} textAnchor="middle" fontSize="9.5" fill="currentColor" fontWeight={500}>
                  {node.label}
                </text>
              </>
            )}
          </motion.g>
        ))}
      </svg>
    </div>
  )
}

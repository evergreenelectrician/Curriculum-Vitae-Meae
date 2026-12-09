import { motion } from 'framer-motion'
import { cn } from '../../../lib/cn'

const LINES = [
  { chord: 'Em', lyric: 'Standing in the crowd' },
  { chord: 'D', lyric: 'Facts confuse me' },
  { chord: 'C', lyric: 'Drowning in the doubt' },
  { chord: 'G', lyric: 'I’m chained and bound' },
  { chord: 'Bm', lyric: 'No emotion' },
]
const LINE_HEIGHT = 34
const BEAT = 60 / 72
const BAR = BEAT * 4

function Phone({ live = false, className }: { live?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        'relative w-[180px] shrink-0 overflow-hidden rounded-[30px] border border-white/10 bg-[#0d0d12] p-3 pt-2.5 shadow-[0_24px_60px_-20px_rgb(20_10_60/0.45)] md:w-[200px]',
        className,
      )}
    >
      <div className="flex items-center justify-between px-1 font-mono text-[8px] text-white/60">
        <span>9:41</span>
        <span className="h-3 w-12 rounded-full bg-black" />
        <span className="flex items-center gap-1 text-[#46c38a]">
          <span className="size-1 rounded-full bg-current" />
          Synced
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between border-b border-white/10 px-1 pb-2 font-mono text-[9px] text-white/70">
        <span className="font-sans text-[11px] font-medium text-white">Real Love</span>
        <span>♩ 72 · 4/4</span>
      </div>
      <p className="mt-2.5 px-1 font-mono text-[8px] tracking-[0.12em] text-[#46c38a]">VERSE 1</p>
      <div className="relative mt-1.5">
        {live && (
          <motion.span
            className="absolute inset-x-0 top-0 rounded-lg border-l-2 border-[#8b7bf5] bg-white/[0.07]"
            style={{ height: LINE_HEIGHT }}
            animate={{ y: LINES.slice(0, 4).map((_, i) => i * LINE_HEIGHT) }}
            transition={{ duration: BAR * 4, times: [0, 0.25, 0.5, 0.75], ease: 'easeInOut', repeat: Infinity }}
          />
        )}
        {LINES.map((line, i) => (
          <p
            key={line.lyric}
            className={cn('relative flex items-center gap-2 overflow-hidden px-2 font-mono text-[10px] whitespace-nowrap text-white/80', i === 4 && 'text-white/35')}
            style={{ height: LINE_HEIGHT }}
          >
            <span className="w-5 text-[#a596ff]">[{line.chord}]</span>
            {line.lyric}
          </p>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1.5 px-1">
        {[0, 1, 2, 3].map((beat) => (
          <motion.span
            key={beat}
            className="h-2.5 flex-1 rounded-[3px] bg-white"
            initial={{ opacity: 0.15 }}
            animate={live ? { opacity: [0.9, 0.15] } : undefined}
            transition={{ duration: BEAT, delay: beat * BEAT, repeat: Infinity, repeatDelay: BAR - BEAT, ease: 'easeOut' }}
          />
        ))}
        <span className="ml-1 font-mono text-[8px] text-white/50">4/4</span>
      </div>
    </div>
  )
}

/** Gruve's stage view: every musician's phone showing the same bar, beat-synced over local Wi-Fi. */
export function TeleprompterVisual() {
  return (
    <div aria-hidden className="no-print pointer-events-none relative mt-8 flex h-[300px] items-center justify-center overflow-hidden select-none md:mt-10 md:h-[330px]">
      <Phone className="-mr-24 scale-[0.82] opacity-45 md:-mr-20" />
      <Phone live className="z-10" />
      <Phone className="-ml-24 scale-[0.82] opacity-45 md:-ml-20" />
    </div>
  )
}

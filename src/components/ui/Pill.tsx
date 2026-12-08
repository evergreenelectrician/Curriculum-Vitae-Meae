import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { asset } from '../../lib/asset'
import { cn } from '../../lib/cn'

interface PillProps {
  children: ReactNode
  className?: string
  logo?: string
  icon?: LucideIcon
}

export function Pill({ children, className, logo, icon: Icon }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[13px] leading-5 tracking-[-0.005em] text-fg/80 transition-colors duration-300 hover:border-line-strong hover:text-fg print:border-none print:p-0 print:text-[1rem] print:text-fg',
        (logo || Icon) && 'pl-1.5',
        className,
      )}
    >
      {logo && (
        <span aria-hidden className="grid size-5 place-items-center rounded-full bg-white p-[3px] ring-1 ring-black/[0.06]">
          <img src={asset(logo)} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
        </span>
      )}
      {!logo && Icon && (
        <span aria-hidden className="grid size-5 place-items-center rounded-full bg-black/[0.04] text-fg/70 dark:bg-white/[0.08] print:hidden">
          <Icon className="size-3" strokeWidth={1.75} />
        </span>
      )}
      {children}
    </span>
  )
}

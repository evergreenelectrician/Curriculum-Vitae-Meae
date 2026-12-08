import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-line px-3 py-1 text-[13px] leading-5 tracking-[-0.005em] text-fg/80 transition-colors duration-300 hover:border-line-strong hover:text-fg print:border-none print:p-0 print:text-[1rem] print:text-fg',
        className,
      )}
    >
      {children}
    </span>
  )
}

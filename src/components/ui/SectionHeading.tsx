import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 max-w-3xl md:mb-20 print:mb-4">
      <p className="mb-4 text-sm font-medium tracking-[-0.01em] text-muted print:hidden">{eyebrow}</p>
      <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-balance md:text-6xl print:border-b print:border-line print:pb-1 print:text-[1.35rem] print:tracking-normal print:uppercase">
        <span className="hidden print:inline">{eyebrow}</span>
        <span className="print:hidden">{title}</span>
      </h2>
      {description && (
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted text-pretty print:hidden">{description}</p>
      )}
    </Reveal>
  )
}

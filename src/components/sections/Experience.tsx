import { motion, useScroll, useSpring } from 'framer-motion'
import { Award, GraduationCap } from 'lucide-react'
import { useRef } from 'react'
import { cvData } from '../../data/cvData'
import { LogoTile } from '../ui/LogoTile'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  const { experience, education } = cvData
  const timelineRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40 print:px-0">
      <SectionHeading
        eyebrow="Selected Experience"
        title="Where I’ve shipped."
        description="Owning the feature lifecycle end to end — from the first customer conversation to release and beyond."
      />

      <ol ref={timelineRef} className="relative">
        <span aria-hidden className="no-print absolute top-2 bottom-2 left-0 w-px bg-line" />
        <motion.span
          aria-hidden
          style={{ scaleY: progress }}
          className="no-print absolute top-2 bottom-2 left-0 w-px origin-top bg-fg"
        />

        {experience.map((item) => (
          <li key={`${item.company}-${item.role}`} className="avoid-break relative pb-20 pl-10 last:pb-0 md:pl-16 print:pb-5 print:pl-0">
            <span
              aria-hidden
              className="no-print absolute top-[0.55rem] left-0 size-[11px] -translate-x-1/2 rounded-full border border-fg bg-bg"
            />
            <Reveal>
              <div className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-8">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
                  {item.logo && <LogoTile src={item.logo} alt={`${item.company} logo`} className="mt-0.5 h-14 w-24 px-3 py-2.5 md:h-16 md:w-28" />}
                  <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] md:text-[1.75rem] print:text-[1.2rem]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-[15px] text-fg/80 print:text-[1rem]">
                    {item.company}
                    {item.companyDescription && <span className="text-muted"> — {item.companyDescription}</span>}
                  </p>
                  </div>
                </div>
                <p className="shrink-0 text-sm text-muted tabular-nums md:pt-2 print:pt-0 print:text-[0.95rem]">
                  {item.period}
                  {item.location && <span> · {item.location}</span>}
                </p>
              </div>

              <ul className="mt-6 max-w-3xl space-y-3 print:mt-2 print:max-w-none print:space-y-1">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="relative pl-5 text-[15px] leading-relaxed text-fg/80 text-pretty before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-muted print:text-[1rem] print:leading-snug print:text-fg"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>

              {item.award && (
                <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[13px] text-fg/80 print:mt-2 print:border-0 print:p-0 print:text-[1rem]">
                  <Award className="size-4" strokeWidth={1.5} aria-hidden />
                  {item.award}
                </p>
              )}
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="mt-28 md:mt-36 print:mt-6">
        <Reveal className="mb-8 flex items-center gap-3 print:mb-2">
          <GraduationCap className="no-print size-5 text-muted" strokeWidth={1.5} aria-hidden />
          <h3 className="text-2xl font-semibold tracking-[-0.02em] print:border-b print:border-line print:pb-1 print:text-[1.35rem] print:tracking-normal print:uppercase">
            Education
          </h3>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3 print:block">
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={index * 0.08} className="avoid-break h-full">
              <div className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 print:mb-2 print:flex-row print:justify-between print:gap-6 print:rounded-none print:border-0 print:p-0">
                <div>
                  {item.logo && <LogoTile src={item.logo} alt={`${item.institution} logo`} className="mb-5 h-14 w-28 px-3 py-2.5" />}
                  <p className="text-[15px] font-medium leading-snug tracking-[-0.01em] print:text-[1rem] print:font-semibold">
                    {item.degree}
                  </p>
                  <p className="mt-2 text-[13px] leading-snug text-muted print:mt-0 print:text-[0.95rem]">
                    {item.institution}
                    {item.location && ` · ${item.location}`}
                  </p>
                </div>
                <p className="mt-auto pt-6 text-[13px] text-muted tabular-nums print:mt-0 print:shrink-0 print:pt-0 print:text-[0.95rem]">
                  {item.period}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

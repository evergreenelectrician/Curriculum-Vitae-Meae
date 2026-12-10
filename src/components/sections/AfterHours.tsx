import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Guitar, KeyboardMusic, Piano, type LucideIcon } from 'lucide-react'
import { cvData } from '../../data/cvData'
import { asset } from '../../lib/asset'
import { cn } from '../../lib/cn'
import { EASE_APPLE, fadeUp, stagger } from '../../lib/motion'
import type { InstrumentIcon } from '../../types/cv'
import { LogoTile } from '../ui/LogoTile'
import { Pill } from '../ui/Pill'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SpotlightCard } from '../ui/SpotlightCard'
import { useRef } from 'react'
import { KeysVisual } from './visuals/KeysVisual'

const instrumentIcons: Record<InstrumentIcon, LucideIcon> = {
  keys: KeyboardMusic,
  piano: Piano,
  guitar: Guitar,
}

export function AfterHours() {
  const { afterHours } = cvData
  const { instruments, genres, bands, gear, photos, stageProject, backdrop } = afterHours
  const sectionRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const backdropY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-60, 140])

  return (
    <div ref={sectionRef} className="relative isolate overflow-hidden">
      {backdrop && (
        <div
          aria-hidden
          className="stage-backdrop no-print pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(95vh,900px)] md:left-[30%] opacity-[0.16] dark:opacity-55"
        >
          <motion.img
            src={asset(backdrop.src)}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ y: backdropY }}
            initial={{ opacity: 0, scale: 1.08 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-20%' }}
            transition={{ duration: 2.4, ease: EASE_APPLE }}
            className="h-full w-full object-cover object-[78%_30%] md:object-[70%_30%]"
          />
        </div>
      )}
    <section id="after-hours" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40 print:px-0">
      <SectionHeading eyebrow="After Hours" title={afterHours.title} description={afterHours.description} />

      <motion.div
        variants={stagger()}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="no-print grid gap-4 md:grid-cols-6 md:gap-5"
      >
        <SpotlightCard variants={fadeUp} className="tint-lilac tint-wash flex flex-col p-7 md:col-span-4 md:p-9">
          <p className="relative text-[13px] font-medium tracking-[-0.005em] text-muted">Evenings & weekends</p>
          <KeysVisual />
          <h3 className="relative mt-10 text-3xl font-semibold tracking-[-0.02em] md:text-4xl">{afterHours.role}</h3>
          <p className="relative mt-3 max-w-lg text-[17px] leading-relaxed text-muted text-pretty">{afterHours.summary}</p>
          <ul className="relative mt-6 flex flex-wrap gap-2">
            {instruments.map((instrument) => (
              <li key={instrument.name}>
                <Pill icon={instrumentIcons[instrument.icon]}>{instrument.name}</Pill>
              </li>
            ))}
          </ul>
        </SpotlightCard>

        <SpotlightCard variants={fadeUp} className="tint-peach tint-wash flex flex-col p-7 md:col-span-2 md:p-9">
          <p className="relative text-[13px] font-medium tracking-[-0.005em] text-muted">Bands</p>
          <ul className="relative mt-8 space-y-6">
            {bands.map((band) => (
              <li key={band.name}>
                {band.logo ? (
                  <div className="w-44 max-w-full">
                    <img src={asset(band.logo)} alt={band.name} className={cn('h-auto w-full', band.logoDark && 'dark:hidden')} />
                    {band.logoDark && <img src={asset(band.logoDark)} alt="" className="hidden h-auto w-full dark:block" />}
                  </div>
                ) : (
                  <p className="text-2xl font-semibold tracking-[-0.02em]">{band.name}</p>
                )}
                <p className="mt-2 text-sm text-muted">{band.note}</p>
              </li>
            ))}
          </ul>
          <div className="relative mt-auto pt-12">
            <p className="text-[13px] font-medium tracking-[-0.005em] text-muted">Genres</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {genres.map((genre) => (
                <li key={genre}>
                  <Pill>{genre}</Pill>
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>

        <SpotlightCard variants={fadeUp} className="p-7 md:col-span-6 md:p-9">
          <p className="relative text-[13px] font-medium tracking-[-0.005em] text-muted">The rig</p>
          <div className="relative mt-4">
            {gear.map((group) => (
              <div
                key={group.category}
                className="grid gap-4 border-b border-line py-6 last:border-0 last:pb-0 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10"
              >
                <h3 className="text-[15px] font-medium tracking-[-0.01em] md:pt-4">{group.category}</h3>
                <ul className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap">
                  {group.items.map((item) => (
                    <li key={item.name} className="flex flex-col items-center gap-2 text-center sm:w-28 md:w-32">
                      <LogoTile src={item.logo} alt={item.name} className="h-12 w-full px-2.5 py-2.5 sm:h-14 sm:px-4 sm:py-3" />
                      <span className="text-[11px] leading-tight text-muted sm:text-[12px]">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SpotlightCard>

        {stageProject && (
          <SpotlightCard variants={fadeUp} className="tint-lilac tint-wash md:col-span-6">
            <a
              href={stageProject.href}
              target="_blank"
              rel="noreferrer noopener"
              className="relative flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:gap-8 md:px-9 md:py-7"
            >
              <span className="block h-8 shrink-0">
                <img src={asset(stageProject.logo)} alt={stageProject.name} className={cn('h-full w-auto', stageProject.logoDark && 'dark:hidden')} />
                {stageProject.logoDark && <img src={asset(stageProject.logoDark)} alt="" className="hidden h-full w-auto dark:block" />}
              </span>
              <p className="flex-1 text-[15px] leading-relaxed text-muted text-pretty">{stageProject.description}</p>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-medium text-fg">
                {stageProject.href.replace(/^https?:\/\//, '')}
                <ArrowUpRight className="size-4 transition-transform duration-300 ease-apple group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              </span>
            </a>
          </SpotlightCard>
        )}
      </motion.div>

      {photos.length > 0 && (
        <Reveal className="no-print mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
          {photos.map((photo) => (
            <figure key={photo.src} className="overflow-hidden rounded-[28px] border border-line bg-surface">
              <img src={asset(photo.src)} alt={photo.alt} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
              {photo.caption && <figcaption className="px-5 py-4 text-[13px] text-muted">{photo.caption}</figcaption>}
            </figure>
          ))}
        </Reveal>
      )}

      <div className="print-only space-y-1 text-[1rem]">
        <p>
          <strong>{afterHours.role}</strong> (evenings & weekends). {afterHours.summary}
        </p>
        <p>Bands: {bands.map((band) => band.name).join(', ')}</p>
        <p>Instruments: {instruments.map((instrument) => instrument.name).join(', ')}</p>
        <p>Genres: {genres.join(', ')}</p>
        {gear.map((group) => (
          <p key={group.category}>
            {group.category}: {group.items.map((item) => item.name).join(', ')}
          </p>
        ))}
        {stageProject && (
          <p>
            Built for the stage: {stageProject.name} ({stageProject.href.replace(/^https?:\/\//, '')}). {stageProject.description}
          </p>
        )}
      </div>
    </section>
    </div>
  )
}

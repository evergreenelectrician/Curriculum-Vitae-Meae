import { motion } from 'framer-motion'
import { Guitar, KeyboardMusic, Piano, type LucideIcon } from 'lucide-react'
import { cvData } from '../../data/cvData'
import { asset } from '../../lib/asset'
import { fadeUp, stagger } from '../../lib/motion'
import type { InstrumentIcon } from '../../types/cv'
import { LogoTile } from '../ui/LogoTile'
import { Pill } from '../ui/Pill'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SpotlightCard } from '../ui/SpotlightCard'
import { KeysVisual } from './visuals/KeysVisual'

const instrumentIcons: Record<InstrumentIcon, LucideIcon> = {
  keys: KeyboardMusic,
  piano: Piano,
  guitar: Guitar,
}

export function AfterHours() {
  const { afterHours } = cvData
  const { instruments, genres, bands, gear, photos } = afterHours

  return (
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
                <p className="text-2xl font-semibold tracking-[-0.02em]">{band.name}</p>
                <p className="mt-1 text-sm text-muted">{band.note}</p>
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
      </div>
    </section>
  )
}

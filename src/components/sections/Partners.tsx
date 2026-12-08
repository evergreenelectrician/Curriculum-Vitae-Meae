import { cvData } from '../../data/cvData'
import { asset } from '../../lib/asset'
import { Reveal } from '../ui/Reveal'

export function Partners() {
  const { partners } = cvData
  if (partners.length === 0) return null
  const loop = [...partners, ...partners]

  return (
    <section aria-label="Integration partners" className="no-print relative py-10 md:py-14">
      <Reveal>
        <p className="mx-auto max-w-6xl px-6 text-[13px] font-medium tracking-[-0.005em] text-muted md:px-10">
          Shipped production integrations with
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="marquee-mask group relative mt-6 overflow-hidden">
          <ul className="marquee flex w-max group-hover:[animation-play-state:paused]">
            {loop.map((brand, index) => (
              <li
                key={`${brand.name}-${index}`}
                aria-hidden={index >= partners.length}
                className="mr-4 flex h-20 w-44 shrink-0 items-center justify-center rounded-3xl border border-black/[0.05] bg-white px-7 shadow-[0_1px_2px_rgb(0_0_0/0.03)] md:h-24 md:w-52"
              >
                <img
                  src={asset(brand.logo)}
                  alt={index < partners.length ? brand.name : ''}
                  loading="lazy"
                  className="h-10 w-full object-contain opacity-85 grayscale-[35%] transition duration-500 ease-apple hover:opacity-100 hover:grayscale-0 md:max-h-11"
                />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}

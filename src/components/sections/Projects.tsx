import { motion } from 'framer-motion'
import { asset } from '../../lib/asset'
import { cvData } from '../../data/cvData'
import { stagger } from '../../lib/motion'
import { LogoTile } from '../ui/LogoTile'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  const { projects, sideProjects } = cvData

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40 print:px-0">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Work that moved the needle."
        description="A few things I designed, built and took all the way to real users."
      />

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid gap-4 md:auto-rows-[minmax(18rem,auto)] md:grid-cols-6 print:block"
      >
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </motion.div>

      <div className="mt-24 md:mt-32 print:mt-4">
        <Reveal className="mb-8 print:mb-2">
          <h3 className="text-2xl font-semibold tracking-[-0.02em] print:text-[1.1rem]">Also built</h3>
        </Reveal>
        <ul className="grid border-t border-line sm:grid-cols-2 print:block print:border-0">
          {sideProjects.map((item, index) => (
            <li key={item.title} className="avoid-break border-b border-line sm:odd:pr-10 sm:even:border-l sm:even:pl-10 print:border-0! print:p-0!">
              <Reveal delay={(index % 2) * 0.08} className="flex gap-5 py-7 print:py-1">
                {item.logo && <LogoTile src={item.logo} alt="" className="mt-0.5 h-11 w-16 px-2 py-2" />}
                <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-[17px] font-medium tracking-[-0.01em] print:text-[1rem] print:font-semibold">{item.title}</p>
                  {item.note && <p className="text-[13px] text-muted print:text-[0.95rem]">{item.note}</p>}
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-muted print:mt-0 print:text-[1rem] print:text-fg">
                  {item.description}
                </p>
                {item.image && (
                  <figure className="no-print mt-5">
                    <img
                      src={asset(item.image)}
                      alt={item.imageCaption ?? item.title}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full max-w-sm rounded-2xl border border-line object-cover object-top shadow-[0_12px_32px_-18px_rgb(0_0_0/0.25)]"
                    />
                    {item.imageCaption && <figcaption className="mt-2 text-[12px] text-muted">{item.imageCaption}</figcaption>}
                  </figure>
                )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

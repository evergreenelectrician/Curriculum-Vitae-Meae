import { ArrowUpRight, BookOpen } from 'lucide-react'
import { fadeUp } from '../../lib/motion'
import type { Project } from '../../types/cv'
import { asset } from '../../lib/asset'
import { cn } from '../../lib/cn'
import { LogoTile } from '../ui/LogoTile'
import { Pill } from '../ui/Pill'
import { SocialIcon } from '../ui/SocialIcon'
import { SpotlightCard } from '../ui/SpotlightCard'
import { FlowVisual } from './visuals/FlowVisual'
import { PartnersVisual } from './visuals/PartnersVisual'
import { RefreshVisual } from './visuals/RefreshVisual'
import { TeleprompterVisual } from './visuals/TeleprompterVisual'

const sizeClasses: Record<Project['size'], string> = {
  large: 'md:col-span-4 md:row-span-2',
  medium: 'md:col-span-2',
  full: 'md:col-span-6',
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.links?.github && { href: project.links.github, label: 'Source on GitHub', icon: <SocialIcon name="github" className="size-4" /> },
    project.links?.caseStudy && { href: project.links.caseStudy, label: 'Read case study', icon: <BookOpen className="size-4" strokeWidth={1.5} /> },
    project.links?.live && { href: project.links.live, label: 'Open live demo', icon: <ArrowUpRight className="size-4" strokeWidth={1.5} /> },
  ].filter((link): link is { href: string; label: string; icon: React.JSX.Element } => Boolean(link))

  if (links.length === 0) return null

  return (
    <div className="no-print relative z-10 flex gap-2">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${project.title}: ${link.label}`}
          title={link.label}
          className="grid size-9 place-items-center rounded-full border border-line text-fg/70 transition-colors duration-300 hover:border-line-strong hover:text-fg"
        >
          {link.icon}
        </a>
      ))}
    </div>
  )
}

function ProjectLogo({ project }: { project: Project }) {
  if (!project.logo) return null
  if (project.logoDark) {
    return (
      <span className="no-print block h-8 md:h-9">
        <img src={asset(project.logo)} alt={project.title} className="h-full w-auto dark:hidden" />
        <img src={asset(project.logoDark)} alt={project.title} className="hidden h-full w-auto dark:block" />
      </span>
    )
  }
  return <LogoTile src={project.logo} alt={project.title} className="h-11 w-28 px-3 py-2" />
}

export function ProjectCard({ project }: { project: Project }) {
  const isLarge = project.size === 'large'
  const isFull = project.size === 'full'

  return (
    <SpotlightCard
      variants={fadeUp}
      className={cn(
        sizeClasses[project.size],
        project.tint && `tint-${project.tint} tint-wash`,
        'flex flex-col p-7 md:p-9 print:mb-3 print:rounded-none print:border-0 print:p-0',
      )}
    >
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex flex-col gap-5">
          <ProjectLogo project={project} />
          <p className="text-[13px] font-medium tracking-[-0.005em] text-muted print:hidden">{project.eyebrow}</p>
        </div>
        <ProjectLinks project={project} />
      </div>

      {project.visual === 'teleprompter' && <TeleprompterVisual />}
      {project.visual === 'flow' && <FlowVisual />}
      {project.visual === 'refresh' && <RefreshVisual />}

      <div className={cn('relative flex flex-1 flex-col justify-end print:mt-0', project.visual === 'flow' || project.visual === 'refresh' ? 'mt-8' : 'mt-10', isFull && 'md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:items-end md:gap-12')}>
        {project.visual === 'partners' && (
          <div className="md:col-span-2">
            <PartnersVisual />
          </div>
        )}
        {project.metric && (
          <div className={cn('mb-8 print:hidden', isFull && 'md:mb-0')}>
            <p
              className={cn(
                'leading-none font-semibold tracking-[-0.04em] tabular-nums',
                isLarge ? 'text-6xl sm:text-7xl lg:text-[8.5rem]' : 'text-5xl lg:text-[3.5rem]',
              )}
            >
              {project.metric.value}
            </p>
            <p className="mt-3 text-sm text-muted">{project.metric.label}</p>
          </div>
        )}

        <div>
          <h3
            className={cn(
              'font-semibold tracking-[-0.02em] print:text-[1.1rem]',
              isLarge ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl',
            )}
          >
            {project.title}
            <span className="hidden font-normal text-muted print:inline"> — {project.eyebrow}</span>
          </h3>
          <p
            className={cn(
              'mt-3 leading-relaxed text-muted text-pretty print:mt-1 print:text-[1rem] print:text-fg',
              isLarge ? 'max-w-lg text-[17px] print:max-w-none' : 'text-[15px]',
            )}
          >
            {project.description}
            {project.metric && (
              <span className="hidden print:inline">
                {' '}
                ({project.metric.label}: {project.metric.value})
              </span>
            )}
          </p>
          <ul className="no-print mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Pill>{tag}</Pill>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SpotlightCard>
  )
}

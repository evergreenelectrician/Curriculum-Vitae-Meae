import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { cvData } from '../../data/cvData'
import { EASE_APPLE } from '../../lib/motion'
import { asset } from '../../lib/asset'
import { printResume } from '../../lib/print'
import { AvailabilityBadge } from '../ui/AvailabilityBadge'
import { CopyEmailButton } from '../ui/CopyEmailButton'
import { MagneticButton } from '../ui/MagneticButton'

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const maskedLine: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 1.2, ease: EASE_APPLE } },
}

const headlineContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035 } },
}

const maskedWord: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 1, ease: EASE_APPLE } },
}

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE_APPLE } },
}

const portraitIn: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 24 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 1.4, ease: EASE_APPLE, delay: 0.2 } },
}

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export function Hero() {
  const { profile, stats, socials } = cvData
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 160])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, reduceMotion ? 1 : 0])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -120])

  const nameLines = profile.name.split(' ')
  const headlineWords = profile.headline.split(' ')
  const pdfHref = profile.resumePdf ? `${import.meta.env.BASE_URL}${profile.resumePdf}` : undefined

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden print:block print:min-h-0 print:overflow-visible"
    >
      <motion.div aria-hidden style={{ y: glowY }} className="no-print pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="aurora-blob absolute -top-[18%] right-[-12%] h-[62vh] w-[62vh] rounded-full bg-[#ffd3bd] opacity-80 blur-[80px] dark:opacity-[0.14]" />
        <div className="aurora-blob absolute top-[8%] right-[18%] h-[48vh] w-[48vh] rounded-full bg-[#ddd2ff] opacity-90 blur-[80px] [animation-delay:-6s] dark:opacity-[0.16]" />
        <div className="aurora-blob absolute top-[34%] right-[-6%] h-[44vh] w-[44vh] rounded-full bg-[#c6e0ff] opacity-90 blur-[80px] [animation-delay:-12s] dark:opacity-[0.14]" />
        <div className="aurora-blob absolute bottom-[4%] left-[-10%] h-[40vh] w-[40vh] rounded-full bg-[#cdf2dd] opacity-70 blur-[80px] [animation-delay:-3s] dark:opacity-[0.1]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </motion.div>

      <motion.div
        style={{ y, opacity }}
        variants={container}
        initial="hidden"
        animate="visible"
        className="mx-auto w-full max-w-6xl px-6 pt-36 pb-20 md:px-10 md:pt-44 print:p-0"
      >
        <motion.div variants={fadeIn} className="no-print mb-10">
          <AvailabilityBadge
            available={profile.availability?.available ?? false}
            label={profile.availability?.label}
            detail={
              <>
                <span className="hidden sm:inline">{profile.currentPosition} · </span>
                {profile.location}
              </>
            }
          />
        </motion.div>

        <div className="flex flex-col-reverse gap-8 md:flex-row md:items-end md:justify-between md:gap-10">
          <h1 className="text-[clamp(4rem,14vw,11rem)] leading-[0.88] font-semibold tracking-[-0.03em] print:text-[2.8rem] print:leading-none print:tracking-[-0.02em]">
            {nameLines.map((line) => (
              <span key={line} className="-mb-[0.18em] block overflow-hidden pb-[0.18em] print:mb-0 print:inline print:pb-0 print:pr-[0.25em]">
                <motion.span variants={maskedLine} className="block will-change-transform print:inline">
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          {profile.photo && (
            <motion.figure
              variants={portraitIn}
              className="no-print relative w-32 shrink-0 sm:w-40 md:w-[clamp(200px,24vw,320px)]"
            >
              <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[#ffd9c4] via-[#e6dcff] to-[#cfe6ff] opacity-70 blur-2xl dark:opacity-20" />
              <img
                src={asset(profile.photo)}
                alt={`Portrait of ${profile.name}`}
                width={880}
                height={880}
                decoding="async"
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-[1.75rem] border border-black/[0.06] object-cover object-[50%_20%] shadow-[0_24px_60px_-24px_rgb(60_40_90/0.35)] md:rounded-[2.25rem] dark:border-white/10"
              />
            </motion.figure>
          )}
        </div>

        <p className="mt-3 hidden text-[1.15rem] font-medium print:block">{profile.role}</p>
        <p className="print-only mt-1 text-[0.95rem]">
          {[profile.location, profile.email, ...socials.filter((s) => s.icon !== 'instagram').map((s) => stripProtocol(s.href))].join('  ·  ')}
        </p>

        <p className="mt-10 max-w-4xl text-[clamp(1.6rem,3.6vw,2.75rem)] leading-[1.12] font-medium tracking-[-0.025em] text-balance print:hidden">
          <span className="sr-only">{profile.headline}</span>
          <motion.span aria-hidden variants={headlineContainer}>
            {headlineWords.map((word, index) => (
              <span key={`${word}-${index}`} className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
                <motion.span variants={maskedWord} className="inline-block will-change-transform">
                  {word}
                  {index < headlineWords.length - 1 ? '\u00a0' : ''}
                </motion.span>
              </span>
            ))}
          </motion.span>
        </p>

        <motion.p
          variants={fadeIn}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty print:mt-4 print:max-w-none print:text-[1rem] print:text-fg"
        >
          {profile.summary}
        </motion.p>

        <motion.div variants={fadeIn} className="no-print mt-10 flex flex-wrap items-center gap-3">
          <MagneticButton
            variant="primary"
            href={pdfHref}
            download={pdfHref ? true : undefined}
            onClick={pdfHref ? undefined : printResume}
          >
            <ArrowDown className="size-[18px]" strokeWidth={1.5} aria-hidden />
            Download PDF
          </MagneticButton>
          <CopyEmailButton email={profile.email} />
          <a
            href="#projects"
            className="group ml-2 inline-flex h-12 items-center gap-1.5 text-[15px] font-medium tracking-[-0.01em] text-fg/70 transition-colors duration-300 hover:text-fg"
          >
            See selected work
            <ArrowRight
              className="size-4 transition-transform duration-500 ease-apple group-hover:translate-x-1"
              strokeWidth={1.5}
              aria-hidden
            />
          </a>
        </motion.div>

        <motion.dl
          variants={fadeIn}
          className="no-print mt-20 grid grid-cols-2 gap-y-8 border-t border-line pt-8 md:mt-28 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="pr-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-4xl font-semibold tracking-[-0.03em] tabular-nums md:text-5xl">{stat.value}</dd>
              <dd className="mt-2 max-w-[14rem] text-[13px] leading-snug text-muted">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  )
}

import { motion, type Variants } from 'framer-motion'
import { Printer } from 'lucide-react'
import { cvData } from '../../data/cvData'
import { EASE_APPLE, SPRING_TACTILE } from '../../lib/motion'
import { printResume } from '../../lib/print'
import { CopyEmailButton } from '../ui/CopyEmailButton'
import { MagneticButton } from '../ui/MagneticButton'
import { Reveal } from '../ui/Reveal'
import { SocialIcon } from '../ui/SocialIcon'

const line: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 1.1, ease: EASE_APPLE } },
}

const HEADLINE = ['Let’s build something', 'that ships.']

export function Contact() {
  const { profile, socials } = cvData

  return (
    <section id="contact" className="no-print mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-44">
      <Reveal>
        <p className="mb-6 text-sm font-medium tracking-[-0.01em] text-muted">Contact</p>
      </Reveal>

      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        transition={{ staggerChildren: 0.1 }}
        className="text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] font-semibold tracking-[-0.03em]"
      >
        {HEADLINE.map((text, index) => (
          <span key={text} className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
            <motion.span variants={line} className={index === 1 ? 'block text-muted' : 'block'}>
              {text}
            </motion.span>
          </span>
        ))}
      </motion.h2>

      <Reveal delay={0.15}>
        <a
          href={`mailto:${profile.email}`}
          className="mt-12 inline-block text-xl font-medium tracking-[-0.02em] break-all text-fg/80 underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors duration-300 hover:text-fg hover:decoration-fg md:text-3xl"
        >
          {profile.email}
        </a>
      </Reveal>

      <Reveal delay={0.25} className="mt-10 flex flex-wrap items-center gap-3">
        <CopyEmailButton email={profile.email} variant="primary" />
        <MagneticButton variant="secondary" onClick={printResume}>
          <Printer className="size-[18px]" strokeWidth={1.5} aria-hidden />
          Print / Save as PDF
        </MagneticButton>
      </Reveal>

      <Reveal delay={0.35} className="mt-16 border-t border-line pt-8">
        <ul className="flex flex-wrap gap-2">
          {socials.map((social) => (
            <li key={social.href}>
              <motion.a
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_TACTILE}
                className="inline-flex h-11 items-center gap-2.5 rounded-full border border-line px-4 text-[14px] font-medium text-fg/75 transition-colors duration-300 hover:border-line-strong hover:text-fg"
              >
                <SocialIcon name={social.icon} className="size-[18px]" />
                {social.label}
              </motion.a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

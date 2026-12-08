import { cvData } from '../../data/cvData'
import type { SkillIconName } from '../../types/cv'
import { Pill } from '../ui/Pill'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { skillIcons } from '../ui/SkillIcon'

interface SpecRowProps {
  label: string
  items: string[]
  delay?: number
  logos?: Record<string, string>
  icons?: Record<string, SkillIconName>
}

function SpecRow({ label, items, delay = 0, logos, icons }: SpecRowProps) {
  return (
    <Reveal
      delay={delay}
      className="avoid-break grid gap-4 border-b border-line py-7 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12 print:grid-cols-[11rem_minmax(0,1fr)] print:gap-4 print:border-0 print:py-0.5"
    >
      <h3 className="text-[15px] font-medium tracking-[-0.01em] md:pt-1 print:pt-0 print:text-[1rem] print:font-semibold">
        {label}
      </h3>
      <ul className="no-print flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item}>
            <Pill logo={logos?.[item]} icon={icons?.[item] && skillIcons[icons[item]]}>
              {item}
            </Pill>
          </li>
        ))}
      </ul>
      <p className="print-only text-[1rem]">{items.join(', ')}</p>
    </Reveal>
  )
}

export function Skills() {
  const { skills, languages, interests, brandLogos, skillIcons: icons } = cvData

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40 print:px-0">
      <SectionHeading
        eyebrow="Skills & Stack"
        title="The toolkit."
        description="What I reach for when a client problem needs solving in production."
      />

      <div className="border-t border-line print:border-0">
        {skills.map((group, index) => (
          <SpecRow key={group.category} label={group.category} items={group.items} delay={index * 0.04} logos={brandLogos} icons={icons} />
        ))}
        <SpecRow label="Languages" items={languages.map((l) => `${l.name} · ${l.level}`)} />
        <SpecRow label="Interests" items={interests} icons={icons} />
      </div>
    </section>
  )
}

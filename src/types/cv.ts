export type SkillIconName =
  | 'api'
  | 'file'
  | 'checklist'
  | 'list'
  | 'cycle'
  | 'map'
  | 'flask'
  | 'rocket'
  | 'trend'
  | 'messages'
  | 'repeat'
  | 'workflow'
  | 'users'
  | 'network'
  | 'lifebuoy'
  | 'briefcase'
  | 'presentation'
  | 'chat'
  | 'heart'
  | 'smartphone'
  | 'wallet'
  | 'vision'
  | 'lightbulb'

export type SocialIcon = 'github' | 'linkedin' | 'instagram' | 'youtube' | 'mail' | 'globe' | 'whatsapp'

export interface SocialLink {
  label: string
  href: string
  icon: SocialIcon
}

export interface Profile {
  name: string
  role: string
  /** One-line value proposition shown under the name. */
  headline: string
  summary: string
  location: string
  email: string
  currentPosition: string
  availability?: {
    available: boolean
    label: string
  }
  /**
   * Optional path to a PDF in /public (e.g. "Agasto_Boney_CV.pdf").
   * When omitted, "Download PDF" opens the browser's print dialog instead.
   */
  resumePdf?: string
  /** Portrait in /public, shown in the hero. */
  photo?: string
}

export interface Stat {
  value: string
  label: string
}

/** Soft pastel wash used behind cards and illustrations. */
export type Tint = 'rose' | 'sky' | 'amber' | 'mint' | 'lilac' | 'peach'

/** A logo file in /public/logos, referenced as "logos/<file>". */
export interface Brand {
  name: string
  logo: string
  href?: string
}

export interface Experience {
  company: string
  /** Company logo, e.g. "logos/prologic.webp". */
  logo?: string
  companyDescription?: string
  role: string
  period: string
  location?: string
  bullets: string[]
  award?: string
}

export interface ProjectLinks {
  live?: string
  github?: string
  caseStudy?: string
}

export interface Project {
  title: string
  eyebrow: string
  description: string
  tags: string[]
  metric?: Stat
  links?: ProjectLinks
  /** Bento footprint: "large" spans 4×2, "medium" 2×1, "full" spans the whole row. */
  size: 'large' | 'medium' | 'full'
  /** Optional illustration shown on the card. "partners" renders the logos in `partners`. */
  visual?: 'teleprompter' | 'flow' | 'refresh' | 'partners'
  /** Pastel colour wash for the card. */
  tint?: Tint
  /** Product logo shown at the top of the card; `logoDark` is swapped in on the dark theme. */
  logo?: string
  logoDark?: string
}

export interface SideProject {
  title: string
  description: string
  note?: string
  logo?: string
}

export interface Education {
  degree: string
  institution: string
  period: string
  location?: string
  logo?: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface Language {
  name: string
  level: string
}

export type InstrumentIcon = 'keys' | 'piano' | 'guitar'

export interface Instrument {
  name: string
  icon: InstrumentIcon
}

export interface Band {
  name: string
  note: string
  /** Shown instead of the name when set. */
  logo?: string
  logoDark?: string
}

export interface GearGroup {
  category: string
  items: Brand[]
}

export interface Photo {
  /** A file in /public, e.g. "images/music/gig.webp". */
  src: string
  alt: string
  caption?: string
}

export interface StageProject {
  name: string
  description: string
  href: string
  logo: string
  logoDark?: string
}

/** The music section: evenings-and-weekends work, kept apart from the main CV. */
export interface AfterHours {
  title: string
  description: string
  role: string
  summary: string
  instruments: Instrument[]
  genres: string[]
  bands: Band[]
  gear: GearGroup[]
  /** A product of yours that came out of the music work, linked under the cards. */
  stageProject?: StageProject
  /** A stage photo faded in behind the section heading. */
  backdrop?: Photo
  /** The photo gallery appears once this has at least one entry. */
  photos: Photo[]
}

export interface CVData {
  profile: Profile
  stats: Stat[]
  socials: SocialLink[]
  /** Clients and partners shown in the logo strip under the hero. */
  partners: Brand[]
  experience: Experience[]
  projects: Project[]
  sideProjects: SideProject[]
  education: Education[]
  skills: SkillGroup[]
  languages: Language[]
  interests: string[]
  afterHours: AfterHours
  /** Maps a skill or tag name to its logo, shown inside the pill. */
  brandLogos: Record<string, string>
  /** Generic line icons for skills and interests that have no brand logo. */
  skillIcons: Record<string, SkillIconName>
}

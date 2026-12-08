export type SocialIcon = 'github' | 'linkedin' | 'instagram' | 'youtube' | 'mail' | 'globe'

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
  availability: {
    available: boolean
    label: string
  }
  /**
   * Optional path to a PDF in /public (e.g. "Agasto_Boney_CV.pdf").
   * When omitted, "Download PDF" opens the browser's print dialog instead.
   */
  resumePdf?: string
}

export interface Stat {
  value: string
  label: string
}

export interface Experience {
  company: string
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
  /** Optional decorative illustration for the card background. */
  visual?: 'notation'
}

export interface SideProject {
  title: string
  description: string
  note?: string
}

export interface Education {
  degree: string
  institution: string
  period: string
  location?: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface Language {
  name: string
  level: string
}

export interface CVData {
  profile: Profile
  stats: Stat[]
  socials: SocialLink[]
  experience: Experience[]
  projects: Project[]
  sideProjects: SideProject[]
  education: Education[]
  skills: SkillGroup[]
  languages: Language[]
  interests: string[]
}

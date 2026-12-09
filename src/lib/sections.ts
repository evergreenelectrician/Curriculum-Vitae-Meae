export const NAV_SECTIONS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'after-hours', label: 'Music' },
  { id: 'contact', label: 'Contact' },
] as const

export const NAV_SECTION_IDS = NAV_SECTIONS.map((section) => section.id)

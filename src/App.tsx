import { MotionConfig } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { AfterHours } from './components/sections/AfterHours'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Partners } from './components/sections/Partners'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { cvData } from './data/cvData'

const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()

export default function App() {
  const { profile } = cvData

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#experience"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <Navbar initials={initialsOf(profile.name)} />
      <main>
        <Hero />
        <Partners />
        <Experience />
        <Projects />
        <Skills />
          <AfterHours />
        <Contact />
      </main>
      <Footer name={profile.name} location={profile.location} />
    </MotionConfig>
  )
}

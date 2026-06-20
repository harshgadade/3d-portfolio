import { useState, useEffect, useCallback } from 'react'
import Scene3D from './components/Scene3D'
import Navigation from './components/Navigation'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import WorkExperience from './components/sections/WorkExperience'
import Skills from './components/sections/Skills'
import Contact from './components/sections/Contact'
import { navItems } from './data/portfolio'
import './App.css'

const sectionIds = navItems.map((item) => item.id)

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('hero')

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const progress = docHeight > 0 ? scrollTop / docHeight : 0
    setScrollProgress(Math.min(progress, 1))

    const viewportMid = scrollTop + window.innerHeight * 0.4
    let current = 'hero'

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el && el.offsetTop <= viewportMid) {
        current = id
      }
    })

    setActiveSection(current)
  }, [])

  useEffect(() => {
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  return (
    <div className="app">
      <Scene3D scroll={scrollProgress} />

      <Navigation activeSection={activeSection} />

      <main className="content">
        <Hero />
        <About />
        <WorkExperience />
        <Skills />
        <Contact />
      </main>
    </div>
  )
}

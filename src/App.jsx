import { useState, useEffect, useCallback } from 'react'
import Scene3D from './components/Scene3D'
import Navigation from './components/Navigation'
import ControlPanel from './components/ControlPanel'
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

  // Interactive controls state
  const [theme, setTheme] = useState('cosmic')
  const [geometry, setGeometry] = useState('icosahedron')
  const [wireframe, setWireframe] = useState(false)
  const [particleDensity, setParticleDensity] = useState('medium')
  const [rotationSpeed, setRotationSpeed] = useState(1)
  const [activePreview, setActivePreview] = useState(null)

  // Sync theme colors with CSS custom properties
  useEffect(() => {
    const root = document.documentElement
    const themeColors = {
      cosmic: { accent: '#818cf8', accent2: '#22d3ee', glow: 'rgba(129, 140, 248, 0.35)' },
      fire: { accent: '#f43f5e', accent2: '#fb923c', glow: 'rgba(244, 63, 94, 0.35)' },
      forest: { accent: '#10b981', accent2: '#2dd4bf', glow: 'rgba(16, 185, 129, 0.35)' },
      nebula: { accent: '#d946ef', accent2: '#a855f7', glow: 'rgba(217, 70, 239, 0.35)' },
    }
    const colors = themeColors[theme] || themeColors.cosmic
    root.style.setProperty('--accent', colors.accent)
    root.style.setProperty('--accent-2', colors.accent2)
    root.style.setProperty('--glow', colors.glow)
  }, [theme])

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
    const initTimer = setTimeout(handleScroll, 0)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      clearTimeout(initTimer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [handleScroll])

  return (
    <div className="app">
      <Scene3D
        scroll={scrollProgress}
        theme={theme}
        geometry={geometry}
        wireframe={wireframe}
        particleDensity={particleDensity}
        rotationSpeed={rotationSpeed}
        activePreview={activePreview}
        onResetPreview={() => setActivePreview(null)}
      />

      <Navigation activeSection={activeSection} />

      <ControlPanel
        theme={theme}
        setTheme={setTheme}
        geometry={geometry}
        setGeometry={setGeometry}
        wireframe={wireframe}
        setWireframe={setWireframe}
        particleDensity={particleDensity}
        setParticleDensity={setParticleDensity}
        rotationSpeed={rotationSpeed}
        setRotationSpeed={setRotationSpeed}
      />

      {activePreview && (
        <div className="preview-reset-banner">
          <span className="preview-indicator">
            Viewing: <strong>{
              activePreview === 'printing' ? '3D Printing' :
              activePreview === 'shapes' ? 'Physics Sandbox' :
              '3D UI Mockup'
            }</strong>
          </span>
          <button className="btn-preview-close" onClick={() => setActivePreview(null)}>
            Reset View
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ marginLeft: '6px' }}
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      )}

      <main className="content">
        <Hero />
        <About />
        <WorkExperience activePreview={activePreview} setActivePreview={setActivePreview} />
        <Skills />
        <Contact />
      </main>
    </div>
  )
}


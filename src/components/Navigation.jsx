import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { navItems } from '../data/portfolio'
import './Navigation.css'

export default function Navigation({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <motion.nav
      className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <button className="nav__logo" onClick={() => scrollTo('hero')}>
        <span className="nav__logo-mark">HG</span>
        <span className="nav__logo-text">Harsh Gadade</span>
      </button>

      <button
        className={`nav__toggle ${menuOpen ? 'nav__toggle--open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
      </button>

      <ul className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`}>
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              className={`nav__link ${activeSection === item.id ? 'nav__link--active' : ''}`}
              onClick={() => scrollTo(item.id)}
            >
              {item.label}
              {activeSection === item.id && <span className="nav__link-dot" />}
            </button>
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}

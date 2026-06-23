import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './ControlPanel.css'

export default function ControlPanel({
  theme,
  setTheme,
  geometry,
  setGeometry,
  wireframe,
  setWireframe,
  particleDensity,
  setParticleDensity,
  rotationSpeed,
  setRotationSpeed,
}) {
  const [isOpen, setIsOpen] = useState(false)

  const themes = [
    { id: 'cosmic', label: 'Cosmic Indigo', color: '#818cf8', secColor: '#22d3ee' },
    { id: 'fire', label: 'Supernova Crimson', color: '#f43f5e', secColor: '#fb923c' },
    { id: 'forest', label: 'Aurora Emerald', color: '#10b981', secColor: '#2dd4bf' },
    { id: 'nebula', label: 'Nebula Amethyst', color: '#d946ef', secColor: '#a855f7' },
  ]

  const geometries = [
    { id: 'icosahedron', label: 'Icosahedron' },
    { id: 'torusKnot', label: 'Torus Knot' },
    { id: 'sphere', label: 'Sphere' },
    { id: 'octahedron', label: 'Octahedron' },
  ]

  const densities = [
    { id: 'low', label: 'Low' },
    { id: 'medium', label: 'Medium' },
    { id: 'high', label: 'High' },
  ]

  return (
    <div className="control-panel-wrapper">
      {/* Floating Toggle Button */}
      <motion.button
        className={`control-toggle-btn ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle Control Center"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <span>Customize 3D</span>
      </motion.button>

      {/* Expanded Control Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="control-panel-dialog glass-card"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          >
            <div className="control-header">
              <h3>3D Control Center</h3>
              <p>Tailor your immersive experience</p>
            </div>

            <div className="control-sections">
              {/* Theme Picker */}
              <div className="control-group">
                <span className="control-label">Aesthetic Palette</span>
                <div className="theme-options">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      className={`theme-btn ${theme === t.id ? 'active' : ''}`}
                      onClick={() => setTheme(t.id)}
                      title={t.label}
                    >
                      <span
                        className="theme-color-dot"
                        style={{
                          background: `linear-gradient(135deg, ${t.color}, ${t.secColor})`,
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Geometry Picker */}
              <div className="control-group">
                <span className="control-label">Central Core Shape</span>
                <div className="segmented-control">
                  {geometries.map((g) => (
                    <button
                      key={g.id}
                      className={`segment-btn ${geometry === g.id ? 'active' : ''}`}
                      onClick={() => setGeometry(g.id)}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Wireframe Toggle */}
              <div className="control-group row">
                <span className="control-label">Wireframe Mesh</span>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={wireframe}
                    onChange={(e) => setWireframe(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              {/* Rotation Speed */}
              <div className="control-group">
                <div className="label-row">
                  <span className="control-label">Auto-Spin Speed</span>
                  <span className="control-value">{rotationSpeed}x</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="3"
                  step="0.1"
                  value={rotationSpeed}
                  className="range-input"
                  onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                />
              </div>

              {/* Particle Count / Stars */}
              <div className="control-group">
                <span className="control-label">Background Star Density</span>
                <div className="segmented-control">
                  {densities.map((d) => (
                    <button
                      key={d.id}
                      className={`segment-btn ${particleDensity === d.id ? 'active' : ''}`}
                      onClick={() => setParticleDensity(d.id)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

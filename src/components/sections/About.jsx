import { motion } from 'framer-motion'
import { about, education } from '../../data/portfolio'

export default function About() {
  return (
    <section id="about" className="section about">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label__num">01</span>
        <span className="section-label__text">About</span>
      </motion.div>

      <motion.div
        className="glass-card about__card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="section-title">
          Frontend developer passionate about <em>3D & web</em>
        </h2>

        <div className="about__text">
          {about.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="about__education">
          <span className="about__education-label">Education</span>
          <p className="about__education-degree">{education.degree}</p>
          <p className="about__education-school">
            {education.school} · {education.period} · {education.honors}
          </p>
        </div>

        <div className="about__stats">
          <div className="stat">
            <span className="stat__value">2+</span>
            <span className="stat__label">Years experience</span>
          </div>
          <div className="stat">
            <span className="stat__value">B.E.</span>
            <span className="stat__label">Computer Science</span>
          </div>
          <div className="stat">
            <span className="stat__value">Mumbai</span>
            <span className="stat__label">Based in India</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { profile } from '../../data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label__num">04</span>
        <span className="section-label__text">Contact</span>
      </motion.div>

      <motion.div
        className="glass-card contact__card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">
          Let&apos;s connect and <em>collaborate</em>
        </h2>
        <p className="contact__subtitle">
          Open to discussing 3D web development, frontend engineering roles, and interesting projects.
          The best way to reach me is through LinkedIn.
        </p>

        <div className="contact__cta">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn--primary">
            Message on LinkedIn
          </a>
        </div>

        <div className="contact__info">
          <div className="contact__info-item">
            <span className="contact__info-label">Location</span>
            <span>{profile.location}</span>
          </div>
          <div className="contact__info-item">
            <span className="contact__info-label">Currently</span>
            <span>Software Development Engineer at MIRA3D</span>
          </div>
        </div>

        <div className="contact__footer">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact__email">
            linkedin.com/in/harsh-gadade
          </a>
          <div className="contact__social">
            {profile.social.map((link) => (
              <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React & Three.js.</p>
      </footer>
    </section>
  )
}

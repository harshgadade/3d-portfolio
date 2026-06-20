import { motion } from 'framer-motion'
import { profile } from '../../data/portfolio'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  return (
    <section id="hero" className="section hero">
      <div className="hero__content">
        <motion.p
          className="hero__eyebrow"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
        >
          {profile.location} · {profile.headline}
        </motion.p>

        <motion.h1
          className="hero__title"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
        >
          {profile.name.split(' ').map((word, i) => (
            <span key={word} className="hero__title-word">
              {word}
              {i === 0 && <br />}
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="hero__role"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={2}
        >
          {profile.role}
        </motion.p>

        <motion.p
          className="hero__tagline"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={3}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={4}
        >
          <a href="#experience" className="btn btn--primary">
            View experience
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost">
            Connect on LinkedIn
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span>Scroll to explore</span>
        <div className="hero__scroll-line" />
      </motion.div>
    </section>
  )
}

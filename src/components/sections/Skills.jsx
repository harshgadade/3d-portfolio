import { motion } from 'framer-motion'
import { skills } from '../../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label__num">03</span>
        <span className="section-label__text">Skills</span>
      </motion.div>

      <motion.div
        className="glass-card skills__card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Tools & technologies I work with</h2>

        <ul className="skills__list">
          {skills.map((skill, i) => (
            <motion.li
              key={skill.name}
              className="skill-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="skill-item__header">
                <span className="skill-item__name">{skill.name}</span>
                <span className="skill-item__level">{skill.level}%</span>
              </div>
              <div className="skill-item__bar">
                <motion.div
                  className="skill-item__fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}

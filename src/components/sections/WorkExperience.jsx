import { motion } from 'framer-motion'
import { experience, highlights } from '../../data/portfolio'

const previewMap = {
  'Interactive 3D Systems': 'shapes',
  'MIRA Software Suite': 'printing',
  'Angular Web Applications': 'uicards',
}

const previewLabels = {
  shapes: 'Launch Physics Sandbox',
  printing: 'Simulate 3D Printing',
  uicards: 'Render 3D UI Mockup',
}

export default function WorkExperience({ activePreview, setActivePreview }) {
  return (
    <section id="experience" className="section experience">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label__num">02</span>
        <span className="section-label__text">Experience</span>
      </motion.div>

      <motion.h2
        className="section-title section-title--center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Where I&apos;ve built and shipped
      </motion.h2>

      <div className="experience__timeline">
        {experience.map((job, i) => (
          <motion.article
            key={job.company + job.role}
            className="experience-card glass-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
          >
            <div className="experience-card__accent" style={{ background: job.color }} />
            <div className="experience-card__header">
              <div>
                <h3 className="experience-card__role">{job.role}</h3>
                {job.link ? (
                  <a href={job.link} target="_blank" rel="noreferrer" className="experience-card__company">
                    {job.company}
                  </a>
                ) : (
                  <span className="experience-card__company">{job.company}</span>
                )}
              </div>
              <span className="experience-card__period">{job.period}</span>
            </div>
            <p className="experience-card__location">{job.location}</p>
            <p className="experience-card__desc">{job.description}</p>
            <ul className="experience-card__tags">
              {job.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <motion.h3
        className="experience__subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Key contributions
      </motion.h3>

      <div className="highlights__grid">
        {highlights.map((item, i) => {
          const previewId = previewMap[item.title]
          const isActive = activePreview === previewId

          return (
            <motion.article
              key={item.title}
              className={`highlight-card glass-card ${isActive ? 'highlight-card--active' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="highlight-card__dot" style={{ background: item.color }} />
              <h4 className="highlight-card__title">{item.title}</h4>
              <p className="highlight-card__desc">{item.description}</p>
              
              <ul className="highlight-card__tags" style={{ marginBottom: previewId ? '1.25rem' : 0 }}>
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              {previewId && (
                <button
                  className={`btn-demo-trigger ${isActive ? 'active' : ''}`}
                  onClick={() => setActivePreview(isActive ? null : previewId)}
                >
                  <span>{isActive ? 'Close 3D Demo' : previewLabels[previewId]}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ marginLeft: '6px', transform: isActive ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }}
                  >
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
              )}
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}


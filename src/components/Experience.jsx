import { motion } from 'framer-motion'
import { fadeInUp } from '../utils/animations'
import SectionTitle from './ui/SectionTitle'
import { experiences, education } from '../data/experience'
import './Experience.css'

const Experience = () => {

  return (
    <section id="experience" className="experience">
      <div className="container">
        <SectionTitle>Experiência</SectionTitle>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`timeline-item ${exp.isCurrent ? 'current' : ''}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeInUp}
              custom={index}
            >
              <div className="timeline-dot">
                {exp.isCurrent && <span className="dot-pulse"></span>}
              </div>
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div>
                    <h3>{exp.title}</h3>
                    <h4>{exp.company}</h4>
                  </div>
                  {exp.isCurrent && <span className="badge-current">Atual</span>}
                </div>
                <div className="timeline-meta">
                  <span className="meta-period">{exp.period}</span>
                  <span className="meta-location">📍 {exp.location}</span>
                </div>
                {exp.description && <p className="timeline-desc">{exp.description}</p>}

                {exp.achievements.length > 0 && (
                  <div className="timeline-achievements">
                    <p className="achievements-label">Projetos principais:</p>
                    <div className="achievements-grid">
                      {exp.achievements.map((a, i) => (
                        <div key={i} className="achievement-chip">
                          <span className="chip-name">{a.project}</span>
                          <span className="chip-tech">{a.tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <SectionTitle style={{ marginTop: '4rem' }}>Formação</SectionTitle>

        <div className="education-grid">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="education-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeInUp}
              custom={index}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div className="edu-icon">🎓</div>
              <h3>{edu.degree}</h3>
              <h4>{edu.field}</h4>
              <p className="edu-institution">{edu.institution}</p>
              <p className="edu-period">{edu.period}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

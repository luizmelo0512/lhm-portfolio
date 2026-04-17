import { motion } from 'framer-motion'
import { fadeInUp } from '../utils/animations'
import SectionTitle from './ui/SectionTitle'
import { skillCategories, certifications } from '../data/skills'
import './Skills.css'

const Skills = () => {

  return (
    <section id="skills" className="skills">
      <div className="container">
        <SectionTitle>Habilidades</SectionTitle>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              className="skill-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeInUp}
              custom={i}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div className="skill-card-header">
                <span className="skill-card-icon">{cat.icon}</span>
                <h3>{cat.title}</h3>
              </div>
              <div className="skill-tags">
                {cat.skills.map((skill, j) => (
                  <span key={j} className="skill-tag">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="certifications"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeInUp}
          custom={6}
        >
          <h3>Certificações</h3>
          <div className="cert-list">
            {certifications.map((cert, index) => (
              <div key={index} className="cert-item">
                <span className="cert-icon">🏆</span>
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

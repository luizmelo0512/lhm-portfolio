import { motion } from 'framer-motion'
import '../Projects.css'

const ProjectCard = ({ project, index, onClick }) => {
  const totalLangs = project.languages.length
  const segmentWidth = 100 / totalLangs

  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
      onClick={onClick}
      layout
    >
      <div className="project-card-bg" style={{ background: project.bgGradient }}>
        <div className="project-card-overlay"></div>
      </div>

      <div className="project-card-content">
        <span className="project-category-badge">{project.category}</span>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-desc">{project.description}</p>

        <div className="project-card-highlights">
          {project.highlights.map((h, i) => (
            <span key={i} className="project-highlight">✦ {h}</span>
          ))}
        </div>

        <div className="project-card-langs">
          {project.languages.map((lang, i) => (
            <span key={i} className="lang-tag" style={{ '--lang-color': lang.color }}>
              <span className="lang-dot" style={{ background: lang.color }}></span>
              {lang.name}
            </span>
          ))}
        </div>
      </div>

      <div className="language-bar">
        {project.languages.map((lang, i) => (
          <div
            key={i}
            className="language-bar-segment"
            style={{
              width: `${segmentWidth}%`,
              backgroundColor: lang.color,
            }}
          ></div>
        ))}
      </div>
    </motion.div>
  )
}

export default ProjectCard

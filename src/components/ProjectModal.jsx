import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import './ProjectModal.css'

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [project])

  if (!project) return null

  return (
    <motion.div 
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div 
        className="modal-content"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="modal-header" style={{ background: project.bgGradient }}>
          <div className="modal-header-overlay"></div>
          <div className="modal-header-content">
            <span className="modal-category">{project.category}</span>
            <h2 className="modal-title">{project.title}</h2>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="modal-link-btn">
                Acessar Projeto
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </a>
            )}
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h3>Sobre o Projeto</h3>
            <p className="modal-desc">{project.description}</p>
          </div>

          <div className="modal-section flex-row">
            <div className="modal-column">
              <h3>Principais Features</h3>
              <ul className="modal-highlights">
                {project.highlights.map((h, i) => (
                  <li key={i}>
                    <span className="highlight-bullet">✦</span> {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-column">
              <h3>Tecnologias</h3>
              <div className="modal-langs">
                {project.languages.map((lang, i) => (
                  <span key={i} className="lang-tag" style={{ '--lang-color': lang.color }}>
                    <span className="lang-dot" style={{ background: lang.color }}></span>
                    {lang.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProjectModal

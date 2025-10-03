import React from 'react'
import './Skills.css'

const Skills = () => {
  const skills = {
    frontend: [
      { name: 'React', level: 90 },
      { name: 'Angular', level: 85 },
      { name: 'VueJS', level: 80 },
      { name: 'Flutter (Web)', level: 85 },
      { name: 'HTML/CSS', level: 95 },
      { name: 'JavaScript/TypeScript', level: 90 }
    ],
    backend: [
      { name: 'Java Spring', level: 85 },
      { name: 'Node.js', level: 80 },
      { name: 'PHP', level: 75 }
    ],
    database: [
      { name: 'PostgreSQL', level: 90 },
      { name: 'SQL Server', level: 85 },
      { name: 'MySQL', level: 85 },
      { name: 'Oracle', level: 75 }
    ],
    mobile: [
      { name: 'Flutter/Dart', level: 90 },
      { name: 'iOS & Android', level: 85 }
    ],
    other: [
      { name: 'Git/GitHub', level: 90 },
      { name: 'Metodologias Ágeis', level: 85 },
      { name: 'Liderança de Equipes', level: 80 },
      { name: 'Arquitetura de Software', level: 85 }
    ]
  }

  const certifications = [
    'Flutter e Dart',
    'SQL (Basic)',
    'SQL (Intermediate)'
  ]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Habilidades & Competências</h2>

        <div className="skills-grid">
          <div className="skill-category">
            <h3>Frontend</h3>
            <div className="skills-list">
              {skills.frontend.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3>Backend</h3>
            <div className="skills-list">
              {skills.backend.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3>Banco de Dados</h3>
            <div className="skills-list">
              {skills.database.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3>Mobile</h3>
            <div className="skills-list">
              {skills.mobile.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3>Outras Competências</h3>
            <div className="skills-list">
              {skills.other.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="certifications">
          <h3>Certificações</h3>
          <div className="cert-list">
            {certifications.map((cert, index) => (
              <div key={index} className="cert-item">
                <span className="cert-icon">🏆</span>
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills

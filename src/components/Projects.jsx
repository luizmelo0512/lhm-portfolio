import React from 'react'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'Sistema HomeCare',
      description: 'Sistema completo de HomeCare para auxiliar enfermeiros no atendimento domiciliar de pacientes. Inclui gestão de pacientes, agendamento de visitas e prontuário eletrônico.',
      technologies: ['Angular', 'Java Spring', 'PostgreSQL'],
      category: 'Saúde Digital',
      highlights: ['Alta disponibilidade', 'Performance otimizada', 'Integração com sistemas hospitalares']
    },
    {
      title: 'Plataforma de Telemedicina',
      description: 'Aplicativo multiplataforma para agendamento e atendimento médico online, com videochamadas integradas e prontuário eletrônico.',
      technologies: ['Flutter', 'Dart', 'API REST', 'Firebase'],
      category: 'Saúde Digital',
      highlights: ['Mobile e Web', 'Tempo real', 'Interface intuitiva']
    },
    {
      title: 'App de Plano de Saúde',
      description: 'Aplicativo mobile para gerenciamento de convênio e carteira de saúde, com funcionalidades de agendamento, histórico médico e acesso a rede credenciada.',
      technologies: ['Flutter', 'Dart', 'API REST'],
      category: 'Saúde Digital',
      highlights: ['iOS & Android', 'Segurança de dados', 'UX otimizada']
    },
    {
      title: 'Portal de Gerenciamento de Obras',
      description: 'Sistema completo para gestão de obras e estruturas para empreiteiras de grande porte, com funcionalidades de KanBan para gerenciamento de tarefas e controle de materiais.',
      technologies: ['React', 'PHP', 'MySQL'],
      category: 'Construção Civil',
      highlights: ['Metodologia Ágil', 'Gestão de tarefas', 'Controle de recursos']
    },
    {
      title: 'Sistema de Agendamento Hospitalar',
      description: 'Sistema de agendamento de consultas integrado com múltiplos sistemas hospitalares, processando grandes volumes de dados com alto desempenho.',
      technologies: ['SQL Server', 'Stored Procedures', 'Integration Services'],
      category: 'Gestão Hospitalar',
      highlights: ['Alta performance', 'Integração multi-sistemas', 'Grande volume de dados']
    },
    {
      title: 'Prontuário Eletrônico',
      description: 'Sistema de prontuário eletrônico do paciente para controle hospitalar de uma grande empresa multinacional, com funcionalidades avançadas de registro e consulta.',
      technologies: ['Angular', 'Java Spring', 'PostgreSQL'],
      category: 'Gestão Hospitalar',
      highlights: ['Multinacional', 'Escalabilidade', 'Segurança avançada']
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projetos Destacados</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <span className="project-category">{project.category}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-highlights">
                {project.highlights.map((highlight, idx) => (
                  <span key={idx} className="highlight-badge">
                    ✓ {highlight}
                  </span>
                ))}
              </div>

              <div className="project-technologies">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

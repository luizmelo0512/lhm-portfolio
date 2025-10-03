import React from 'react'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      title: 'Desenvolvedor Freelance',
      company: 'Freelance',
      period: 'Março de 2025 - Presente',
      location: 'Blumenau, Santa Catarina, Brasil',
      description: '',
      achievements: []
    },
    {
      title: 'Desenvolvedor',
      company: 'Pulsati',
      period: 'Novembro de 2021 - Janeiro de 2025 (3 anos 3 meses)',
      location: 'Blumenau, Santa Catarina, Brasil',
      description: 'Contribuí para diversos projetos, tanto internos quanto para terceiros, utilizando uma ampla gama de tecnologias, incluindo Angular, Java Spring, PostgreSQL, Flutter e React. Meus papéis variaram desde o desenvolvimento prático até a liderança de equipes de desenvolvimento.',
      achievements: [
        {
          project: 'Sistema HomeCare',
          tech: 'Angular, Java Spring, PostgreSQL',
          desc: 'Desenvolvi e mantive um sistema de HomeCare, auxiliando enfermeiros no atendimento domiciliar de pacientes. Garanti alta disponibilidade e performance.'
        },
        {
          project: 'Agendamento de Consulta',
          tech: 'SQL Server',
          desc: 'Desenvolvi consultas e objetos para um sistema de agendamento integrado com múltiplos sistemas hospitalares com grandes volumes de dados.'
        },
        {
          project: 'Integração MySQL e Oracle',
          tech: 'MySQL, Oracle',
          desc: 'Criei scripts para integrar dados entre bancos de clientes e o Tasy em um sistema de gerenciamento hospitalar.'
        },
        {
          project: 'App agendamento de consultas',
          tech: 'Flutter, Dart',
          desc: 'Desenvolvi uma plataforma de agendamento e atendimento médico online, criando aplicações em Flutter/Dart para Mobile e Web.'
        },
        {
          project: 'App de plano de saúde',
          tech: 'Flutter, Dart',
          desc: 'Desenvolvi e sustentei um aplicativo de convênio e carteira de saúde, utilizando Flutter/Dart.'
        },
        {
          project: 'Gerenciamento de obras',
          tech: 'React, PHP',
          desc: 'Desenvolvi um portal de gerenciamento de obras e estruturas para empreiteiras de grande porte, utilizando KanBans.'
        },
        {
          project: 'Gerenciamento hospitalar',
          tech: 'Angular, Java Spring',
          desc: 'Desenvolvi e mantive um prontuário eletrônico do paciente para um sistema de controle hospitalar de uma grande empresa multinacional.'
        },
        {
          project: 'Gerenciamento de rotinas de clínica médica',
          tech: 'React, Java Spring',
          desc: 'Desenvolvi e mantive soluções para um sistema de gerenciamento clínico, criando novas funcionalidades com formulários dinâmicos em React.'
        }
      ]
    },
    {
      title: 'Desenvolvedor',
      company: 'WK Sistemas',
      period: 'Abril de 2021 - Julho de 2021 (4 meses)',
      location: 'Blumenau, Santa Catarina, Brasil',
      description: '',
      achievements: []
    },
    {
      title: 'Desenvolvedor',
      company: 'Ksys Sistemas de Gestão',
      period: 'Março de 2020 - Maio de 2020 (3 meses)',
      location: 'Blumenau, Santa Catarina, Brasil',
      description: 'Atuei no desenvolvimento e na sustentação de um produto utilizado por uma grande quantidade de usuários, garantindo sua estabilidade e evolução contínua. Trabalhei com Angular, Delphi e PostgreSQL.',
      achievements: []
    }
  ]

  const education = [
    {
      degree: 'Curso Superior de Tecnologia (CST)',
      field: 'Análise e Desenvolvimento de Sistemas',
      institution: 'UNIASSELVI',
      period: 'Maio de 2023 - Dezembro de 2025'
    },
    {
      degree: 'Graduação',
      field: 'Sistemas de Informação',
      institution: 'UNIASSELVI',
      period: '2020'
    },
    {
      degree: 'Técnico em Informática',
      field: 'Programador',
      institution: 'Cedup Herman Hering',
      period: '2017 - 2019'
    }
  ]

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Experiência Profissional</h2>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                <p className="period">{exp.period}</p>
                <p className="location">{exp.location}</p>
                {exp.description && <p className="description">{exp.description}</p>}

                {exp.achievements.length > 0 && (
                  <div className="achievements">
                    <h5>Projetos e Realizações:</h5>
                    {exp.achievements.map((achievement, idx) => (
                      <div key={idx} className="achievement-item">
                        <strong>{achievement.project}:</strong>{' '}
                        <span className="tech-badge">{achievement.tech}</span>
                        <p>{achievement.desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="education-section">
          <h2 className="section-title">Formação Acadêmica</h2>
          <div className="education-grid">
            {education.map((edu, index) => (
              <div key={index} className="education-card">
                <h3>{edu.degree}</h3>
                <h4>{edu.field}</h4>
                <p className="institution">{edu.institution}</p>
                <p className="period">{edu.period}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

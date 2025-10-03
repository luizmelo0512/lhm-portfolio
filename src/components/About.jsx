import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Sobre Mim</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Desenvolvedor com mais de 5 anos de experiência criando soluções robustas e escaláveis para os setores de <strong>saúde</strong>, <strong>construção civil</strong> e <strong>gestão empresarial</strong>. Atualmente trabalhando como freelancer, focado em entregar projetos de alta qualidade com as mais diversas tecnologias.
            </p>

            <div className="highlights">
              <div className="highlight-item">
                <h3>Saúde Digital</h3>
                <p>Criação de sistemas de telemedicina, agendamento de consultas, prontuários eletrônicos e aplicativos de planos de saúde, sempre priorizando a experiência do usuário e a segurança dos dados.</p>
              </div>

              <div className="highlight-item">
                <h3>Gestão Hospitalar</h3>
                <p>Desenvolvimento de sistemas HomeCare e integração entre múltiplos sistemas hospitalares, garantindo alta disponibilidade e performance mesmo com grandes volumes de dados.</p>
              </div>

              <div className="highlight-item">
                <h3>Construção Civil</h3>
                <p>Soluções completas para gerenciamento de obras, tarefas e materiais, utilizando metodologias ágeis como KanBan para otimizar processos.</p>
              </div>
            </div>

            <div className="differentials">
              <h3>Diferenciais</h3>
              <ul>
                <li>Experiência em liderança de equipes de desenvolvimento</li>
                <li>Foco em arquiteturas escaláveis e performance</li>
                <li>Especialista em integração de sistemas complexos</li>
                <li>Paixão por resolver problemas reais através da tecnologia</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

import React from 'react'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/luiz-henrique-de-melo-2436b0191',
      icon: '💼'
    },
    {
      name: 'Email',
      url: 'mailto:luizpwmelo@gmail.com',
      icon: '📧'
    },
    {
      name: 'Telefone',
      url: 'tel:+5547991602144',
      icon: '📱'
    }
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Luiz Henrique de Melo</h3>
            <p>Desenvolvedor Full Stack apaixonado por criar soluções inovadoras e escaláveis.</p>
          </div>

          <div className="footer-section">
            <h4>Links Rápidos</h4>
            <ul className="footer-links">
              <li><a onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>Sobre</a></li>
              <li><a onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}>Habilidades</a></li>
              <li><a onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}>Experiência</a></li>
              <li><a onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>Projetos</a></li>
              <li><a onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Contato</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contato</h4>
            <div className="social-links">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target={link.url.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="social-link"
                  title={link.name}
                >
                  <span className="social-icon">{link.icon}</span>
                  <span className="social-name">{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Luiz Henrique de Melo. Todos os direitos reservados.</p>
          <button onClick={scrollToTop} className="scroll-top" aria-label="Voltar ao topo">
            ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer

import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinks = [
    { label: 'Sobre', id: 'about' },
    { label: 'Habilidades', id: 'skills' },
    { label: 'Experiência', id: 'experience' },
    { label: 'Projetos', id: 'projects' },
    { label: 'Contato', id: 'contact' },
  ]

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/luiz-henrique-de-melo-2436b0191',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
        </svg>
      )
    },
    {
      name: 'Email',
      url: 'mailto:luizpwmelo@gmail.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      )
    },
    {
      name: 'GitHub',
      url: 'https://github.com/luizmelo0512',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      )
    }
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo" onClick={scrollToTop}>
              <svg className="footer-logo-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="trident-footer" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f0d060" />
                    <stop offset="50%" stopColor="#d4af37" />
                    <stop offset="100%" stopColor="#b8961f" />
                  </linearGradient>
                </defs>
                <rect x="15" y="10" width="2" height="20" fill="url(#trident-footer)" rx="0.5" />
                <path d="M16 2 L14.5 10 L17.5 10 Z" fill="url(#trident-footer)" />
                <path d="M10 4 Q9 8, 8 10 L12 10 L14.5 10" stroke="url(#trident-footer)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10 4 L9 4 L8.5 6 L10 5.5 Z" fill="url(#trident-footer)" />
                <path d="M22 4 Q23 8, 24 10 L20 10 L17.5 10" stroke="url(#trident-footer)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M22 4 L23 4 L23.5 6 L22 5.5 Z" fill="url(#trident-footer)" />
                <circle cx="16" cy="29" r="1.5" fill="url(#trident-footer)" />
                <rect x="14" y="26" width="4" height="1" fill="url(#trident-footer)" rx="0.5" />
              </svg>
              <span className="footer-logo-text">LHM</span>
            </div>
            <p className="footer-tagline">
              Desenvolvedor Full Stack apaixonado por criar soluções inovadoras e escaláveis.
            </p>
          </div>

          <div className="footer-links">
            <h4 className="footer-heading">Navegação</h4>
            <ul className="footer-nav-links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a onClick={() => scrollToSection(link.id)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-social">
            <h4 className="footer-heading">Social</h4>
            <div className="footer-social-links">
              {socialLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target={link.url.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="footer-social-item"
                  title={link.name}
                >
                  {link.icon}
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} LHM Group. Todos os direitos reservados.</p>
          <button onClick={scrollToTop} className="scroll-top-btn" aria-label="Voltar ao topo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer

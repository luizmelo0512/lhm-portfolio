import React from 'react'
import './Hero.css'

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="highlight">Luiz Henrique de Melo</span>
            </h1>
            <p className="hero-subtitle">
              Desenvolvedor Full Stack
            </p>
            <div className="hero-info">
              <div className="info-item">
                <span className="info-label">Localização:</span>
                <span className="info-value">Blumenau, SC</span>
              </div>
              <div className="info-item">
                <span className="info-label">Experiência:</span>
                <span className="info-value">+5 anos</span>
              </div>
              <div className="info-item">
                <span className="info-label">Especialidades:</span>
                <span className="info-value">React • Flutter • Angular • Java Spring</span>
              </div>
            </div>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={scrollToContact}>
                Contato
              </button>
              <a
                href="https://www.linkedin.com/in/luiz-henrique-de-melo-2436b0191"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-avatar">
              <div className="avatar-placeholder">LHM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

import React, { useState, useEffect } from 'react'
import './Header.css'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMenuOpen(false)
    }
  }

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="nav">
          <div className="logo" onClick={() => scrollToSection('hero')}>
            <svg className="logo-icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="trident-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="50%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
              </defs>

              {/* Haste central */}
              <rect x="15" y="10" width="2" height="20" fill="url(#trident-gradient)" rx="0.5"/>

              {/* Ponta central - reta e pontiaguda */}
              <path d="M16 2 L14.5 10 L17.5 10 Z" fill="url(#trident-gradient)"/>

              {/* Ponta esquerda - curvada para fora */}
              <path d="M10 4 Q9 8, 8 10 L12 10 L14.5 10"
                    stroke="url(#trident-gradient)"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"/>
              <path d="M10 4 L9 4 L8.5 6 L10 5.5 Z" fill="url(#trident-gradient)"/>

              {/* Ponta direita - curvada para fora */}
              <path d="M22 4 Q23 8, 24 10 L20 10 L17.5 10"
                    stroke="url(#trident-gradient)"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"/>
              <path d="M22 4 L23 4 L23.5 6 L22 5.5 Z" fill="url(#trident-gradient)"/>

              {/* Detalhes decorativos na base */}
              <circle cx="16" cy="29" r="1.5" fill="url(#trident-gradient)"/>
              <rect x="14" y="26" width="4" height="1" fill="url(#trident-gradient)" rx="0.5"/>
            </svg>
            <span className="logo-name">LHM</span>
          </div>

          <button
            className={`menu-toggle ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <li><a onClick={() => scrollToSection('about')}>Sobre</a></li>
            <li><a onClick={() => scrollToSection('skills')}>Habilidades</a></li>
            <li><a onClick={() => scrollToSection('experience')}>Experiência</a></li>
            <li><a onClick={() => scrollToSection('projects')}>Projetos</a></li>
            <li><a onClick={() => scrollToSection('contact')}>Contato</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header

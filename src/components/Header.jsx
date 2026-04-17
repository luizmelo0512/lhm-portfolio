import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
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

  const navItems = [
    { label: 'Sobre', id: 'about' },
    { label: 'Habilidades', id: 'skills' },
    { label: 'Experiência', id: 'experience' },
    { label: 'Projetos', id: 'projects' },
    { label: 'Contato', id: 'contact' },
  ]

  return (
    <motion.header
      className={`header ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="container">
        <nav className="nav">
          <div className="logo" onClick={() => scrollToSection('hero')}>
            <svg className="logo-icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="trident-gold" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f0d060" />
                  <stop offset="50%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#b8961f" />
                </linearGradient>
              </defs>
              <rect x="15" y="10" width="2" height="20" fill="url(#trident-gold)" rx="0.5" />
              <path d="M16 2 L14.5 10 L17.5 10 Z" fill="url(#trident-gold)" />
              <path d="M10 4 Q9 8, 8 10 L12 10 L14.5 10"
                stroke="url(#trident-gold)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round" />
              <path d="M10 4 L9 4 L8.5 6 L10 5.5 Z" fill="url(#trident-gold)" />
              <path d="M22 4 Q23 8, 24 10 L20 10 L17.5 10"
                stroke="url(#trident-gold)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round" />
              <path d="M22 4 L23 4 L23.5 6 L22 5.5 Z" fill="url(#trident-gold)" />
              <circle cx="16" cy="29" r="1.5" fill="url(#trident-gold)" />
              <rect x="14" y="26" width="4" height="1" fill="url(#trident-gold)" rx="0.5" />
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
            {navItems.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.4 }}
              >
                <a onClick={() => scrollToSection(item.id)}>{item.label}</a>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>
    </motion.header>
  )
}

export default Header

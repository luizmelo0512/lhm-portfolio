import { motion } from 'framer-motion'
import './Hero.css'

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <div className="hero-grid-pattern"></div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            {/* <motion.p
              className="hero-greeting"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Olá, eu sou
            </motion.p> */}

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <span className="hero-name">Luiz Henrique</span>
              <span className="hero-surname">de Melo</span>
            </motion.h1>

            <motion.div
              className="hero-role"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <span className="role-label">Desenvolvedor Full Stack</span>
              <span className="role-divider">|</span>
              <span className="role-stack">React • Flutter • Java Spring</span>
            </motion.div>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              +5 anos criando soluções robustas e escaláveis para
              <strong> saúde digital</strong>, <strong>construção civil</strong> e
              <strong> gestão empresarial</strong>.
            </motion.p>

            <motion.div
              className="hero-stats"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Anos Exp.</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">15+</span>
                <span className="stat-label">Projetos</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">6+</span>
                <span className="stat-label">Tecnologias</span>
              </div>
            </motion.div>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
            >
              <button className="btn btn-primary" onClick={scrollToProjects}>
                <span>Ver Projetos</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
              <a
                href="https://www.linkedin.com/in/luiz-henrique-de-melo-2436b0191"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                LinkedIn
              </a>
              <button className="btn btn-ghost" onClick={scrollToContact}>
                Contato
              </button>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="visual-container">
              <div className="trident-emblem">
                <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="trident-svg">
                  <defs>
                    <linearGradient id="trident-hero-gold" x1="60" y1="0" x2="60" y2="140" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#f0d060" />
                      <stop offset="40%" stopColor="#d4af37" />
                      <stop offset="100%" stopColor="#8a6914" />
                    </linearGradient>
                    <linearGradient id="trident-hero-cyan" x1="60" y1="0" x2="60" y2="140" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#00d2ff" />
                      <stop offset="100%" stopColor="#0080b3" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <rect x="56" y="45" width="8" height="85" rx="4" fill="url(#trident-hero-gold)" filter="url(#glow)" />
                  <path d="M60 5 L52 48 L68 48 Z" fill="url(#trident-hero-gold)" filter="url(#glow)" />
                  <path d="M30 12 Q20 35, 18 48 L42 48" stroke="url(#trident-hero-gold)" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
                  <path d="M30 12 L26 10 L23 18 L30 15 Z" fill="url(#trident-hero-gold)" />
                  <path d="M90 12 Q100 35, 102 48 L78 48" stroke="url(#trident-hero-gold)" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
                  <path d="M90 12 L94 10 L97 18 L90 15 Z" fill="url(#trident-hero-gold)" />
                  <circle cx="60" cy="128" r="6" fill="url(#trident-hero-gold)" filter="url(#glow)" />
                  <rect x="48" y="118" width="24" height="4" rx="2" fill="url(#trident-hero-gold)" />
                </svg>
              </div>
              <div className="orbit-ring"></div>
              <div className="orbit-ring orbit-ring-2"></div>
              <div className="particle particle-1"></div>
              <div className="particle particle-2"></div>
              <div className="particle particle-3"></div>
              <div className="particle particle-4"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero

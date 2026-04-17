import { motion } from 'framer-motion'
import { fadeInUp } from '../utils/animations'
import SectionTitle from './ui/SectionTitle'
import { contactCards } from '../data/contact'
import './Contact.css'

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <SectionTitle>Contato</SectionTitle>

        <motion.p
          className="contact-subtitle"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeInUp}
          custom={1}
        >
          Sempre aberto a novos desafios e oportunidades. Vamos conversar!
        </motion.p>

        <div className="contact-grid">
          {contactCards.map((card, i) => (
            <motion.div
              key={i}
              className={`contact-card contact-card--${card.color}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeInUp}
              custom={i + 2}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              {card.link ? (
                <a
                  href={card.link}
                  target={card.link.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="contact-card-link"
                >
                  <span className="contact-card-icon">{card.icon}</span>
                  <div className="contact-card-info">
                    <h4>{card.title}</h4>
                    <p>{card.value}</p>
                  </div>
                  <span className="contact-card-arrow">→</span>
                </a>
              ) : (
                <div className="contact-card-link">
                  <span className="contact-card-icon">{card.icon}</span>
                  <div className="contact-card-info">
                    <h4>{card.title}</h4>
                    <p>{card.value}</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact

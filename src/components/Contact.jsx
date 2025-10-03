import React from 'react'
import './Contact.css'

const Contact = () => {
  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'luizpwmelo@gmail.com',
      link: 'mailto:luizpwmelo@gmail.com'
    },
    {
      icon: '📱',
      title: 'Telefone',
      value: '(47) 99160-2144',
      link: 'tel:+5547991602144'
    },
    {
      icon: '📍',
      title: 'Localização',
      value: 'Blumenau, SC - Brasil',
      link: null
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'Luiz Henrique de Melo',
      link: 'https://www.linkedin.com/in/luiz-henrique-de-melo-2436b0191'
    }
  ]

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Contato</h2>
        <p className="contact-intro">
          Estou sempre aberto a novos desafios e oportunidades. Entre em contato!
        </p>

        <div className="contact-content-centered">
          <div className="info-cards">
            {contactInfo.map((info, index) => (
              <div key={index} className="info-card">
                <span className="info-icon">{info.icon}</span>
                <div className="info-details">
                  <h4>{info.title}</h4>
                  {info.link ? (
                    <a
                      href={info.link}
                      target={info.link.startsWith('http') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p>{info.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

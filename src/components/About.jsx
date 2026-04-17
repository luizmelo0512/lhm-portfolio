import { motion } from 'framer-motion'
import { fadeInUp } from '../utils/animations'
import SectionTitle from './ui/SectionTitle'
import { aboutHighlights, aboutDifferentials } from '../data/about'
import './About.css'

const About = () => {

  return (
    <section id="about" className="about">
      <div className="container">
        <SectionTitle>Sobre Mim</SectionTitle>

        <div className="about-content">
          <motion.p
            className="about-intro"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            custom={1}
          >
            Desenvolvedor com mais de <strong>5 anos de experiência</strong> criando soluções
            robustas e escaláveis para os setores de saúde, construção civil e gestão empresarial.
            Atualmente na <strong>Ottimizza Automação Contábil</strong> como Desenvolvedor Java,
            além de atuar como freelancer entregando projetos de alta qualidade.
          </motion.p>

          <div className="about-highlights">
            {aboutHighlights.map((item, i) => (
              <motion.div
                key={i}
                className="about-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeInUp}
                custom={i + 2}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <span className="about-card-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="about-differentials"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeInUp}
            custom={5}
          >
            <h3>Diferenciais</h3>
            <div className="diff-grid">
              {aboutDifferentials.map((diff, i) => (
                <div key={i} className="diff-item">
                  <span className="diff-check">✦</span>
                  <span>{diff}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About

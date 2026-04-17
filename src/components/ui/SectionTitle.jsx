import { motion } from 'framer-motion'
import { fadeInUp } from '../../utils/animations'

const SectionTitle = ({ children, margin = "-100px", style }) => {
  return (
    <motion.h2
      className="section-title"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin }}
      variants={fadeInUp}
      style={style}
    >
      {children}
    </motion.h2>
  )
}

export default SectionTitle

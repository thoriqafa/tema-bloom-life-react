import { motion } from 'framer-motion'
import { cardIn, stagger } from '../components/motion.js'

export default function Placeholder({ name }) {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate" className="page">
      <motion.section variants={cardIn} className="card paper placeholder">
        <motion.span className="placeholder-flower"
          animate={{ rotate: [0, 6, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
          ✿
        </motion.span>
        <p className="eyebrow">{name}</p>
        <h1 className="serif">A seed, not yet a flower.</h1>
        <p className="muted">
          This corner of the garden is reserved for {name.toLowerCase()}.
          It will follow the same pastel cards, chips, and gentle motion
          as the rest of Bloom Life.
        </p>
      </motion.section>
    </motion.div>
  )
}

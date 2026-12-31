import { AnimatePresence, motion } from 'framer-motion'
import { EASE } from './motion.js'

export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          className="toast"
          role="status"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {toast.text}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

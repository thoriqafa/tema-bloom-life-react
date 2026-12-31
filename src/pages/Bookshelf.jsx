import { useState } from 'react'
import { motion } from 'framer-motion'
import { BOOKS } from '../data.js'
import Modal from '../components/Modal.jsx'
import { cardIn, hoverLift, stagger, tapPress } from '../components/motion.js'

export default function Bookshelf({ notify }) {
  const [books, setBooks] = useState(BOOKS)
  const [openId, setOpenId] = useState(null)
  const open = books.find((b) => b.id === openId)
  const now = books[0]
  const pct = (b) => Math.min(100, Math.round((b.page / b.total) * 100))

  const addPages = (n) => {
    setBooks((prev) => prev.map((b) => (b.id === openId
      ? { ...b, page: Math.min(b.total, b.page + n) } : b)))
    notify(`+${n} page${n > 1 ? 's' : ''} — happy reading`)
  }

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" className="page">
      <motion.div variants={cardIn} className="page-head">
        <p className="eyebrow">Bookshelf</p>
        <h1 className="serif">Stories on the shelf.</h1>
        <p className="muted">Tap a spine to open its reading journal.</p>
      </motion.div>

      <motion.section variants={cardIn} className="card paper shelf-card">
        <div className="shelf">
          {books.map((b, i) => (
            <motion.button key={b.id} type="button" className="book-spine"
              style={{ background: b.color, height: `${168 + (i % 3) * 18}px` }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.06, type: 'spring', stiffness: 220, damping: 22 }}
              whileHover={{ y: -12 }} whileTap={tapPress}
              onClick={() => setOpenId(b.id)}
              aria-label={`${b.title} by ${b.author}`}>
              <span className="spine-title">{b.title}</span>
            </motion.button>
          ))}
        </div>
        <div className="shelf-board" />
      </motion.section>

      <motion.section variants={cardIn} whileHover={hoverLift} className="card paper">
        <p className="eyebrow">Now reading</p>
        <div className="card-head">
          <h2 className="serif">{now.title}</h2>
          <span className="muted">page {now.page} / {now.total} · {pct(now)}%</span>
        </div>
        <div className="progress-track">
          <motion.div className="progress-fill violet"
            animate={{ width: `${pct(now)}%` }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }} />
        </div>
      </motion.section>

      <Modal open={Boolean(open)} onClose={() => setOpenId(null)} label="Reading journal">
        {open && (
          <>
            <p className="eyebrow">Reading journal</p>
            <h2 className="serif modal-title">{open.title}</h2>
            <p className="muted">by {open.author}</p>
            <p className="big-number serif">{open.page}<span className="big-unit"> / {open.total} pages · {pct(open)}%</span></p>
            <div className="progress-track">
              <motion.div className="progress-fill violet"
                animate={{ width: `${pct(open)}%` }}
                transition={{ type: 'spring', stiffness: 90, damping: 20 }} />
            </div>
            <div className="btn-row">
              <motion.button type="button" className="btn primary" whileTap={tapPress} onClick={() => addPages(1)}>+1 page</motion.button>
              <motion.button type="button" className="btn primary" whileTap={tapPress} onClick={() => addPages(10)}>+10 pages</motion.button>
            </div>
          </>
        )}
      </Modal>
    </motion.div>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cardIn, hoverLift, stagger, tapPress } from '../components/motion.js'

export default function Medication({ notify }) {
  const [taken, setTaken] = useState([true, true, false, false, false, false, false, false, false, false])
  const [history, setHistory] = useState([{ label: 'Vitamin D', time: '08:02' }, { label: 'Vitamin D', time: '08:02' }])
  const count = taken.filter(Boolean).length

  const take = (i) => {
    if (taken[i]) return
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    setTaken((prev) => prev.map((v, j) => (j === i ? true : v)))
    setHistory((prev) => [{ label: 'Vitamin D', time }, ...prev])
    notify(`Dose logged at ${time}`)
  }

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" className="page">
      <motion.div variants={cardIn} className="page-head">
        <p className="eyebrow">Medication</p>
        <h1 className="serif">Small pills, steady days.</h1>
        <p className="muted">Tap a tablet in the blister to log a dose.</p>
      </motion.div>

      <div className="grid-2">
        <motion.section variants={cardIn} whileHover={hoverLift} className="card paper">
          <div className="card-head">
            <p className="eyebrow">Vitamin D · blister</p>
            <span className="muted">{10 - count} left</span>
          </div>
          <div className="blister">
            {taken.map((isTaken, i) => (
              <motion.button key={i} type="button"
                className={`tablet${isTaken ? ' empty' : ''}`}
                aria-label={isTaken ? `Tablet ${i + 1}, taken` : `Take tablet ${i + 1}`}
                aria-pressed={isTaken}
                whileHover={isTaken ? undefined : { scale: 1.12 }}
                whileTap={tapPress}
                animate={{ scale: isTaken ? 0.82 : 1, opacity: isTaken ? 0.45 : 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                onClick={() => take(i)}>
                <span className="tablet-line" />
              </motion.button>
            ))}
          </div>
          <motion.button type="button" className="btn ghost" whileTap={tapPress}
            onClick={() => { setTaken(Array(10).fill(false)); setHistory([]); notify('Blister refilled') }}>
            Reset blister
          </motion.button>
        </motion.section>

        <motion.section variants={cardIn} whileHover={hoverLift} className="card paper">
          <p className="eyebrow">Taken today</p>
          <p className="big-number serif">{count}<span className="big-unit"> doses</span></p>
          <div className="progress-track">
            <motion.div className="progress-fill violet"
              animate={{ width: `${count * 10}%` }}
              transition={{ type: 'spring', stiffness: 90, damping: 20 }} />
          </div>
          <ul className="history">
            <AnimatePresence initial={false}>
              {history.map((h, i) => (
                <motion.li key={`${h.time}-${history.length - i}`}
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}>
                  <span>{h.label}</span><span className="muted">{h.time}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {history.length === 0 && <p className="muted">No doses logged yet today.</p>}
        </motion.section>
      </div>
    </motion.div>
  )
}

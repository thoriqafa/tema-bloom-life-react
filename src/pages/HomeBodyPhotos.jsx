import { useState } from 'react'
import { motion } from 'framer-motion'
import { CHORES, MOVEMENT, PHOTOS } from '../data.js'
import { cardIn, hoverLift, stagger } from '../components/motion.js'

export default function HomeBodyPhotos({ notify }) {
  const [done, setDone] = useState({})
  const max = Math.max(...MOVEMENT.map((m) => m.minutes))

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" className="page">
      <motion.div variants={cardIn} className="page-head">
        <p className="eyebrow">Home · Body · Photos</p>
        <h1 className="serif">The nest, the body, the light.</h1>
      </motion.div>

      <div className="grid-2">
        <motion.section variants={cardIn} whileHover={hoverLift} className="card paper">
          <p className="eyebrow">Home chores</p>
          {CHORES.map((c) => (
            <div key={c.room} className="chore-room">
              <h3>{c.room}</h3>
              {c.tasks.map((t) => {
                const key = `${c.room}-${t}`
                return (
                  <label key={key} className="check-row">
                    <input type="checkbox" checked={Boolean(done[key])}
                      onChange={() => {
                        setDone((prev) => ({ ...prev, [key]: !prev[key] }))
                        if (!done[key]) notify(`${t} — done, lovely`)
                      }} />
                    <span className={done[key] ? 'strike' : ''}>{t}</span>
                  </label>
                )
              })}
            </div>
          ))}
        </motion.section>

        <motion.section variants={cardIn} whileHover={hoverLift} className="card paper">
          <p className="eyebrow">Body · movement this week</p>
          <div className="movement-chart">
            {MOVEMENT.map((m, i) => (
              <div key={m.day} className="movement-col">
                <motion.div className="movement-bar"
                  initial={{ height: 0 }}
                  animate={{ height: `${(m.minutes / max) * 100}%` }}
                  transition={{ delay: 0.2 + i * 0.08, type: 'spring', stiffness: 110, damping: 18 }} />
                <span>{m.day}</span>
                <span className="muted">{m.minutes}m</span>
              </div>
            ))}
          </div>
          <p className="muted">235 minutes of gentle movement. The body says thank you.</p>
        </motion.section>
      </div>

      <motion.section variants={cardIn} className="card paper">
        <div className="card-head">
          <p className="eyebrow">Photowall</p>
          <span className="muted">gradient placeholders — swap in real photos</span>
        </div>
        <div className="photowall">
          {PHOTOS.map((bg, i) => (
            <motion.div key={i} className="photo-tile" style={{ background: bg }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.06, duration: 0.45 }}
              whileHover={{ scale: 1.04, rotate: i % 2 ? 0.6 : -0.6 }} />
          ))}
        </div>
      </motion.section>
    </motion.div>
  )
}

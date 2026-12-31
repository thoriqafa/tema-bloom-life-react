import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { HABITS } from '../data.js'
import { cardIn, hoverLift, stagger, tapPress } from '../components/motion.js'

const SPARKLES = [
  { left: '6%', top: '12%', delay: 0 }, { left: '88%', top: '9%', delay: 0.8 },
  { left: '72%', top: '30%', delay: 1.6 }, { left: '14%', top: '58%', delay: 2.2 },
  { left: '94%', top: '64%', delay: 1.1 }, { left: '46%', top: '6%', delay: 2.7 },
]

function Flower({ color, done }) {
  return (
    <svg viewBox="0 0 40 40" className="flower" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse key={deg} cx="20" cy="11" rx="6" ry="9" fill={color}
          opacity={done ? 0.95 : 0.35} transform={`rotate(${deg} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="5" fill="#fff3c9" />
    </svg>
  )
}

function GrowthTree() {
  const leaves = [
    [100, 42, 26, '#f7a8c4'], [66, 66, 20, '#e87fb0'], [134, 66, 20, '#f9c2d8'],
    [84, 30, 16, '#fde7f0'], [118, 34, 15, '#f2a0c0'], [100, 78, 18, '#d96a9e'],
  ]
  return (
    <svg viewBox="0 0 200 190" className="tree" aria-hidden="true">
      <path d="M100 186 C 98 140, 96 116, 88 92 M100 186 C 102 142, 106 118, 116 94 M100 186 L100 96"
        stroke="#8a5a3b" strokeWidth="7" fill="none" strokeLinecap="round" />
      {leaves.map(([cx, cy, r, fill], i) => (
        <motion.circle key={i} cx={cx} cy={cy} r={r} fill={fill} opacity="0.88"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.88 }}
          transition={{ delay: 0.35 + i * 0.12, type: 'spring', stiffness: 160, damping: 16 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }} />
      ))}
    </svg>
  )
}

export default function Overview({ notify }) {
  const [habits, setHabits] = useState(HABITS)
  const [glasses, setGlasses] = useState(5)
  const heat = useMemo(
    () => Array.from({ length: 18 * 7 }, (_, i) => (Math.sin(i * 1.7) + Math.cos(i * 0.6) + 2) / 4),
    [],
  )
  const doneCount = habits.filter((h) => h.done).length

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" className="page overview">
      {SPARKLES.map((s, i) => (
        <motion.span key={i} className="sparkle" style={{ left: s.left, top: s.top }}
          animate={{ opacity: [0.15, 0.9, 0.15], scale: [0.7, 1.25, 0.7] }}
          transition={{ duration: 3.4, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }} />
      ))}

      <motion.section variants={cardIn} className="hero-card glass">
        <p className="eyebrow eyebrow-pink">Tuesday · moonlight check-in</p>
        <h1 className="serif hero-title">Good evening, Emma.</h1>
        <p className="hero-sub">
          {doneCount} of {habits.length} habits bloomed today. The garden is quiet,
          the moon is up, and tomorrow can wait.
        </p>
        <div className="habit-row">
          {habits.map((h, i) => (
            <motion.button key={h.name} type="button" className="habit"
              whileHover={{ y: -4 }} whileTap={tapPress}
              onClick={() => {
                setHabits((prev) => prev.map((x, j) => (j === i ? { ...x, done: !x.done } : x)))
                notify(h.done ? `${h.name} unmarked` : `${h.name} bloomed ✿`)
              }}
              aria-pressed={h.done}>
              <Flower color={h.color} done={h.done} />
              <span>{h.name}</span>
            </motion.button>
          ))}
        </div>
      </motion.section>

      <div className="grid-3">
        <motion.section variants={cardIn} whileHover={hoverLift} className="card glass">
          <p className="eyebrow eyebrow-pink">Wellbeing Studio</p>
          <p className="big-number serif">8.4</p>
          <p className="muted-light">Overall bloom score, up from 7.9 last week.</p>
          <div className="progress-track dark">
            <motion.div className="progress-fill pink"
              initial={{ width: 0 }} animate={{ width: '84%' }}
              transition={{ duration: 1.1, ease: [0.22, 0.9, 0.28, 1], delay: 0.3 }} />
          </div>
        </motion.section>

        <motion.section variants={cardIn} whileHover={hoverLift} className="card glass tree-card">
          <p className="eyebrow eyebrow-pink">Your growth tree</p>
          <GrowthTree />
          <p className="muted-light">Day 214 of tending. New leaves this week: 6.</p>
        </motion.section>

        <motion.section variants={cardIn} whileHover={hoverLift} className="card glass">
          <p className="eyebrow eyebrow-pink">Water</p>
          <p className="big-number serif">{glasses}<span className="big-unit"> / 8 glasses</span></p>
          <div className="glass-row">
            {Array.from({ length: 8 }, (_, i) => (
              <motion.button key={i} type="button" aria-label={`Glass ${i + 1}`}
                className={`water-glass${i < glasses ? ' filled' : ''}`}
                whileHover={{ y: -3 }} whileTap={tapPress}
                animate={{ scale: i < glasses ? 1 : 0.94 }}
                onClick={() => setGlasses(i + 1 === glasses ? i : i + 1)} />
            ))}
          </div>
          <p className="muted-light">Tap a glass to log your water.</p>
        </motion.section>
      </div>

      <motion.section variants={cardIn} whileHover={hoverLift} className="card glass">
        <div className="card-head">
          <p className="eyebrow eyebrow-pink">Rhythm · last 18 weeks</p>
          <span className="muted-light">darker = fuller days</span>
        </div>
        <div className="heatmap" aria-hidden="true">
          {heat.map((v, i) => (
            <motion.span key={i}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + (i % 18) * 0.03, duration: 0.35 }}
              style={{ background: `rgba(168,120,255,${0.12 + v * 0.85})` }} />
          ))}
        </div>
      </motion.section>
    </motion.div>
  )
}

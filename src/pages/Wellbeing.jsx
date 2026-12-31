import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MOOD_COLORS, MOOD_LABELS } from '../data.js'
import { cardIn, hoverLift, stagger, tapPress } from '../components/motion.js'

function HappinessJar({ count }) {
  return (
    <div className="happy-jar-wrap">
      <motion.div className="happy-glow"
        animate={{ opacity: [0.45, 0.85, 0.45], scale: [1, 1.12, 1] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }} />
      <svg viewBox="0 0 140 170" className="happy-jar" aria-hidden="true">
        <defs>
          <radialGradient id="jarGlow" cx="50%" cy="62%" r="55%">
            <stop offset="0%" stopColor="#ffe9a8" />
            <stop offset="60%" stopColor="#f7a8c4" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#c2187a" stopOpacity="0.25" />
          </radialGradient>
        </defs>
        <rect x="42" y="8" width="56" height="14" rx="6" fill="#d9c2f7" />
        <path d="M34 30 Q30 44 30 62 L30 138 Q30 160 52 160 L88 160 Q110 160 110 138 L110 62 Q110 44 106 30 Z"
          fill="url(#jarGlow)" stroke="#e6dcfb" strokeWidth="3" />
        {Array.from({ length: Math.min(count, 14) }, (_, i) => (
          <motion.circle key={i}
            cx={46 + (i % 4) * 16} cy={140 - Math.floor(i / 4) * 20} r="6"
            fill="#fff7d6" opacity="0.9"
            animate={{ cy: [140 - Math.floor(i / 4) * 20, 134 - Math.floor(i / 4) * 20, 140 - Math.floor(i / 4) * 20] }}
            transition={{ duration: 2.8 + (i % 3) * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.18 }} />
        ))}
      </svg>
    </div>
  )
}

export default function Wellbeing({ notify }) {
  const [memories, setMemories] = useState(['First snow on the balcony', 'Mum laughed on the phone', 'Perfect croissant'])
  const [memoryText, setMemoryText] = useState('')
  const [letter, setLetter] = useState('')
  const [sealed, setSealed] = useState(false)
  const [moods, setMoods] = useState(() =>
    Array.from({ length: 364 }, (_, i) => (i < 210 ? 1 + ((i * 7) % 5) : 0)))

  const moodCounts = useMemo(() => {
    const counts = Array(MOOD_COLORS.length).fill(0)
    moods.forEach((m) => { counts[m] += 1 })
    return counts
  }, [moods])

  const addMemory = () => {
    const text = memoryText.trim()
    if (!text) return
    setMemories((prev) => [text, ...prev])
    setMemoryText('')
    notify('Memory tucked into the jar ✿')
  }

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" className="page">
      <motion.div variants={cardIn} className="page-head">
        <p className="eyebrow">Wellbeing</p>
        <h1 className="serif">Tend the inner garden.</h1>
      </motion.div>

      <div className="grid-2">
        <motion.section variants={cardIn} whileHover={hoverLift} className="card paper">
          <p className="eyebrow">Happiness Jar</p>
          <HappinessJar count={memories.length + 6} />
          <p className="muted center">{memories.length} glowing memories saved for a grey day.</p>
          <div className="inline-form">
            <input value={memoryText} onChange={(e) => setMemoryText(e.target.value)}
              placeholder="A small good thing today…" aria-label="New memory"
              onKeyDown={(e) => { if (e.key === 'Enter') addMemory() }} />
            <motion.button type="button" className="btn primary" whileTap={tapPress} onClick={addMemory}>
              Add
            </motion.button>
          </div>
          <div className="chip-cloud">
            <AnimatePresence initial={false}>
              {memories.slice(0, 6).map((m) => (
                <motion.span key={m} className="memory-chip" layout
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}>
                  {m}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </motion.section>

        <motion.section variants={cardIn} whileHover={hoverLift} className="card paper">
          <p className="eyebrow">Future Self</p>
          <motion.div className="envelope" animate={{ rotate: sealed ? 0 : -1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}>
            <span className="envelope-flap" />
            <motion.span className="wax-seal"
              animate={{ scale: sealed ? 1 : 0.6, opacity: sealed ? 1 : 0.35 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}>
              ✿
            </motion.span>
            <p className="serif envelope-text">
              {sealed ? 'Sealed with love. Opens Jan 2028.' : 'Dear future me…'}
            </p>
          </motion.div>
          {!sealed && (
            <>
              <textarea className="letter-input" rows="4" value={letter}
                onChange={(e) => setLetter(e.target.value)}
                placeholder="Write what you hope she remembers…" aria-label="Letter to future self" />
              <motion.button type="button" className="btn primary" whileTap={tapPress}
                onClick={() => { setSealed(true); notify('Letter sealed for future you') }}>
                Seal the letter
              </motion.button>
            </>
          )}
          {sealed && (
            <motion.button type="button" className="btn ghost" whileTap={tapPress}
              onClick={() => setSealed(false)}>
              Write another
            </motion.button>
          )}
        </motion.section>
      </div>

      <motion.section variants={cardIn} className="card paper">
        <div className="card-head">
          <p className="eyebrow">Mood in Colors · 2027</p>
          <span className="muted">click a day to recolor it</span>
        </div>
        <div className="mood-grid">
          {moods.map((m, i) => (
            <motion.button key={i} type="button" className="mood-cell"
              style={{ background: MOOD_COLORS[m] }}
              aria-label={`Day ${i + 1}: ${MOOD_LABELS[m]}`}
              whileHover={{ scale: 1.35 }} whileTap={{ scale: 0.85 }}
              onClick={() => setMoods((prev) => prev.map((v, j) => (j === i ? (v + 1) % MOOD_COLORS.length : v)))} />
          ))}
        </div>
        <div className="legend-row">
          {MOOD_LABELS.map((label, i) => (
            <span key={label} className="legend-item">
              <span className="legend-dot" style={{ background: MOOD_COLORS[i] }} />
              {label} · {moodCounts[i]}
            </span>
          ))}
        </div>
      </motion.section>
    </motion.div>
  )
}

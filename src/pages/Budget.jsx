import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { BUDGET_CATEGORIES, INITIAL_JARS } from '../data.js'
import Modal from '../components/Modal.jsx'
import { cardIn, hoverLift, stagger, tapPress } from '../components/motion.js'

const money = (n) => `$${n.toFixed(2)}`

function Donut({ categories }) {
  const total = categories.reduce((s, c) => s + c.amount, 0)
  const R = 70
  const C = 2 * Math.PI * R
  let offset = 0
  return (
    <svg viewBox="0 0 180 180" className="donut" aria-hidden="true">
      {categories.map((c, i) => {
        const frac = c.amount / total
        const dash = frac * C
        const el = (
          <motion.circle key={c.name} cx="90" cy="90" r={R} fill="none"
            stroke={c.color} strokeWidth="26"
            strokeDasharray={`${Math.max(dash - 3, 0)} ${C - dash + 3}`}
            transform="rotate(-90 90 90)"
            initial={{ strokeDashoffset: -offset + C * 0.25, opacity: 0 }}
            animate={{ strokeDashoffset: -offset, opacity: 1 }}
            transition={{ delay: 0.25 + i * 0.18, duration: 0.9, ease: [0.22, 0.9, 0.28, 1] }} />
        )
        offset += dash
        return el
      })}
      <text x="90" y="86" textAnchor="middle" className="donut-total">{money(total)}</text>
      <text x="90" y="106" textAnchor="middle" className="donut-sub">spent</text>
    </svg>
  )
}

export default function Budget({ notify }) {
  const [jars, setJars] = useState(INITIAL_JARS)
  const [left, setLeft] = useState(313.5)
  const [depositJar, setDepositJar] = useState(null)
  const [amount, setAmount] = useState('25')
  const jar = useMemo(() => jars.find((j) => j.id === depositJar), [jars, depositJar])

  const confirm = () => {
    const value = Math.max(0, Number(amount) || 0)
    if (!jar || value === 0) return
    setJars((prev) => prev.map((j) => (j.id === jar.id ? { ...j, saved: j.saved + value } : j)))
    setLeft((prev) => Math.max(0, prev - value))
    setDepositJar(null)
    notify(`${money(value)} tucked into ${jar.name}`)
  }

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" className="page">
      <motion.div variants={cardIn} className="page-head">
        <p className="eyebrow">Budget · January 2027</p>
        <h1 className="serif">Left to spend {money(left)}</h1>
        <p className="muted">Gentle money, watched with love.</p>
      </motion.div>

      <div className="grid-2">
        <motion.section variants={cardIn} whileHover={hoverLift} className="card paper">
          <p className="eyebrow">Where it went</p>
          <div className="donut-wrap">
            <Donut categories={BUDGET_CATEGORIES} />
            <ul className="legend">
              {BUDGET_CATEGORIES.map((c) => (
                <li key={c.name}>
                  <span className="legend-dot" style={{ background: c.color }} />
                  {c.name}<span className="muted">{money(c.amount)}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        <motion.section variants={cardIn} className="card paper">
          <p className="eyebrow">Savings jars</p>
          <div className="jar-row">
            {jars.map((j) => (
              <div key={j.id} className="jar">
                <div className="jar-glass">
                  <motion.div className="jar-fill" style={{ background: j.color }}
                    animate={{ height: `${Math.min(100, (j.saved / j.goal) * 100)}%` }}
                    transition={{ type: 'spring', stiffness: 70, damping: 18 }} />
                  <span className="jar-amount serif">${j.saved}</span>
                </div>
                <p className="jar-name">{j.name}</p>
                <p className="muted">of ${j.goal}</p>
                <motion.button type="button" className="btn primary" whileTap={tapPress}
                  onClick={() => setDepositJar(j.id)}>
                  Deposit
                </motion.button>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      <Modal open={Boolean(jar)} onClose={() => setDepositJar(null)} label="Deposit to jar">
        {jar && (
          <>
            <p className="eyebrow">Savings jar</p>
            <h2 className="serif modal-title">{jar.name}</h2>
            <p className="muted">${jar.saved} of ${jar.goal} saved. How much shall we tuck away?</p>
            <label className="field">
              <span>Amount ($)</span>
              <input type="number" min="1" value={amount}
                onChange={(e) => setAmount(e.target.value)} autoFocus />
            </label>
            <div className="btn-row">
              <motion.button type="button" className="btn primary" whileTap={tapPress} onClick={confirm}>
                Deposit {money(Math.max(0, Number(amount) || 0))}
              </motion.button>
              <motion.button type="button" className="btn ghost" whileTap={tapPress} onClick={() => setDepositJar(null)}>
                Not now
              </motion.button>
            </div>
          </>
        )}
      </Modal>
    </motion.div>
  )
}

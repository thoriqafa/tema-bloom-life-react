import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { DAYS, INITIAL_TASKS } from '../data.js'
import { cardIn, stagger, tapPress } from '../components/motion.js'

export default function Agenda({ notify }) {
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [dragId, setDragId] = useState(null)
  const [overDay, setOverDay] = useState(null)

  const drop = (day) => {
    if (!dragId) return
    setTasks((prev) => prev.map((t) => (t.id === dragId ? { ...t, day } : t)))
    const task = tasks.find((t) => t.id === dragId)
    if (task && task.day !== day) notify(`“${task.title}” moved to ${day}`)
    setDragId(null)
    setOverDay(null)
  }

  const monday = tasks.filter((t) => t.day === 'Mon')

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" className="page">
      <motion.div variants={cardIn} className="page-head">
        <p className="eyebrow">Agenda · week of Jan 4</p>
        <h1 className="serif">A week, gently planned.</h1>
        <p className="muted">Drag a task to another day — it glides there.</p>
      </motion.div>

      <LayoutGroup>
        <motion.div variants={cardIn} className="week-grid">
          {DAYS.map((day) => (
            <div key={day}
              className={`day-col${overDay === day ? ' is-over' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setOverDay(day) }}
              onDragLeave={() => setOverDay(null)}
              onDrop={() => drop(day)}>
              <p className="day-name">{day}</p>
              <AnimatePresence>
                {tasks.filter((t) => t.day === day).map((t) => (
                  <motion.div key={t.id} layout layoutId={t.id}
                    className={`task-chip${t.done ? ' done' : ''}${dragId === t.id ? ' dragging' : ''}`}
                    style={{ background: t.color }}
                    draggable
                    onDragStart={() => setDragId(t.id)}
                    onDragEnd={() => { setDragId(null); setOverDay(null) }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
                    {t.title}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </LayoutGroup>

      <div className="grid-2">
        <motion.section variants={cardIn} className="card paper">
          <p className="eyebrow">Monday list</p>
          {monday.length === 0 && <p className="muted">Nothing on Monday. Lovely.</p>}
          {monday.map((t) => (
            <label key={t.id} className="check-row">
              <input type="checkbox" checked={t.done}
                onChange={() => setTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} />
              <span className={t.done ? 'strike' : ''}>{t.title}</span>
            </label>
          ))}
        </motion.section>

        <motion.section variants={cardIn} whileHover={{ rotate: 0, y: -3 }}
          className="sticky-note" style={{ rotate: -1.2 }}>
          <p className="eyebrow">Note to self</p>
          <p className="serif note-text">Buy the good tea. Call grandma on Sunday. No plans after 8pm — moonlight hours.</p>
          <motion.button type="button" className="btn ghost" whileTap={tapPress}
            onClick={() => notify('Note pinned to your week')}>
            Pin it
          </motion.button>
        </motion.section>
      </div>
    </motion.div>
  )
}

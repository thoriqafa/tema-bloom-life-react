import { motion } from 'framer-motion'
import { MENU } from '../data.js'
import { tapPress } from './motion.js'

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">✿</span>
        <span className="brand-name">Bloom Life</span>
      </div>
      <p className="sidebar-label">My workspace</p>
      <nav className="menu" aria-label="Workspace">
        {MENU.map((item) => {
          const isActive = active === item
          return (
            <motion.button
              key={item}
              type="button"
              className={`menu-item${isActive ? ' is-active' : ''}`}
              onClick={() => onSelect(item)}
              whileTap={tapPress}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive && (
                <motion.span
                  className="menu-pill"
                  layoutId="activePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="menu-text">{item}</span>
            </motion.button>
          )
        })}
      </nav>
      <div className="sidebar-foot">
        <strong>A gentle year ahead</strong>
        <span>2027, one bloom at a time.</span>
      </div>
    </aside>
  )
}

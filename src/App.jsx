import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import Toast from './components/Toast.jsx'
import { pageVariants } from './components/motion.js'
import { MENU_ALIAS } from './data.js'
import Overview from './pages/Overview.jsx'
import Agenda from './pages/Agenda.jsx'
import Bookshelf from './pages/Bookshelf.jsx'
import Medication from './pages/Medication.jsx'
import Budget from './pages/Budget.jsx'
import Wellbeing from './pages/Wellbeing.jsx'
import HomeBodyPhotos from './pages/HomeBodyPhotos.jsx'
import Placeholder from './pages/Placeholder.jsx'

const PAGES = {
  Overview, Agenda, Bookshelf, Medication, Budget, Wellbeing, HomeBodyPhotos,
}

export default function App() {
  const [menu, setMenu] = useState('Overview')
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  const notify = useCallback((text) => {
    setToast({ id: Date.now(), text })
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2600)
  }, [])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const pageKey = MENU_ALIAS[menu] ?? menu
  const Page = PAGES[pageKey]
  const dark = pageKey === 'Overview'

  return (
    <MotionConfig reducedMotion="user">
      <div className={`shell${dark ? ' is-dark' : ''}`}>
        <Sidebar active={menu} onSelect={setMenu} />
        <div className="main-col">
          <Header page={menu} />
          <main className="content">
            <AnimatePresence mode="wait">
              <motion.div
                key={pageKey + menu}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                {Page ? <Page notify={notify} /> : <Placeholder name={menu} />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
        <Toast toast={toast} />
      </div>
    </MotionConfig>
  )
}

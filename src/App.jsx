import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Breadcrumb, Button, Sidebar, Toasts, Topbar } from './components/ui/index.js'
import {
  ComponentsSection, FoundationsSection, OverviewSection, PatternsSection, TemplatesSection,
} from './showcase/Sections.jsx'

const NAV = [
  { label: 'Mulai', items: [{ id: 'overview', label: 'Overview', icon: '◆' }] },
  { label: 'Asset Library', items: [
    { id: 'foundations', label: 'Foundations & Tokens', icon: '◐' },
    { id: 'components', label: 'Components', icon: '▦' },
    { id: 'patterns', label: 'Patterns', icon: '▤' },
    { id: 'templates', label: 'Templates', icon: '▧' },
  ] },
]
const TITLES = {
  overview: 'Overview', foundations: 'Foundations & Tokens', components: 'Components',
  patterns: 'Patterns', templates: 'Templates',
}

export default function App() {
  const [page, setPage] = useState(() => (location.hash || '#overview').slice(1) in TITLES ? location.hash.slice(1) : 'overview')
  const [dark, setDark] = useState(false)
  const [toasts, setToasts] = useState([])
  const toastId = useRef(0)

  const toast = useCallback((tone, title, description) => {
    const id = ++toastId.current
    setToasts((t) => [...t, { id, tone, title, description }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200)
  }, [])

  const go = useCallback((id) => {
    setPage(id)
    history.replaceState(null, '', `#${id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  return (
    <MotionConfig reducedMotion="user">
      <div className="docs-shell">
        <aside className="docs-side">
          <div className="docs-brand">
            <div className="docs-logo" aria-hidden="true">B</div>
            <div>
              <h1>Bloom Enterprise</h1>
              <p>Design Assets · v2.0</p>
            </div>
          </div>
          <Sidebar sections={NAV} value={page} onChange={go} label="Dokumentasi design system" />
          <div style={{ padding: '18px 12px 0', fontSize: 12.5, color: 'var(--bloom-text-muted)', lineHeight: 1.6 }}>
            Asset design untuk website & aplikasi enterprise: tokens, komponen React, pola, dan template.
          </div>
        </aside>

        <div className="docs-main">
          <Topbar
            left={<Breadcrumb items={[{ label: 'Bloom Enterprise' }, { label: TITLES[page] }]} />}
            right={(
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <a className="b-btn b-btn--ghost b-btn--sm" href="https://github.com/thoriqafa/tema-bloom-life-react" target="_blank" rel="noreferrer">GitHub ↗</a>
                <Button variant="secondary" size="sm" onClick={() => setDark((d) => !d)} aria-pressed={dark}>
                  {dark ? '☀ Terang' : '☾ Gelap'}
                </Button>
              </div>
            )}
          />
          <main className="docs-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
              >
                {page === 'overview' && <OverviewSection go={go} />}
                {page === 'foundations' && <FoundationsSection />}
                {page === 'components' && <ComponentsSection toast={toast} />}
                {page === 'patterns' && <PatternsSection toast={toast} />}
                {page === 'templates' && <TemplatesSection toast={toast} />}
              </motion.div>
            </AnimatePresence>
          </main>
          <footer className="docs-footer">
            Bloom Enterprise Design Assets — design tokens, komponen UI React, patterns & templates untuk website enterprise. Lisensi MIT.
          </footer>
        </div>

        <nav className="mobile-nav" aria-label="Navigasi dokumentasi">
          {Object.entries(TITLES).map(([id, label]) => (
            <button key={id} aria-current={page === id ? 'page' : undefined} onClick={() => go(id)}>
              {label.split(' ')[0]}
            </button>
          ))}
        </nav>
        <Toasts items={toasts} onDismiss={(id) => setToasts((t) => t.filter((x) => x.id !== id))} />
      </div>
    </MotionConfig>
  )
}

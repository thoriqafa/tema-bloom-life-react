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
const MOBILE_NAV = [
  { id: 'overview', label: 'Overview', icon: '◆' },
  { id: 'foundations', label: 'Tokens', icon: '◐' },
  { id: 'components', label: 'Komponen', icon: '▦' },
  { id: 'patterns', label: 'Patterns', icon: '▤' },
  { id: 'templates', label: 'Template', icon: '▧' },
]

export default function App() {
  const [page, setPage] = useState(() => (location.hash || '#overview').slice(1) in TITLES ? location.hash.slice(1) : 'overview')
  const [dark, setDark] = useState(true) // Nocturne adalah wajah utama; Bone via toggle
  const [drawer, setDrawer] = useState(false)
  const [toasts, setToasts] = useState([])
  const toastId = useRef(0)

  const toast = useCallback((tone, title, description) => {
    const id = ++toastId.current
    setToasts((t) => [...t, { id, tone, title, description }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200)
  }, [])

  const go = useCallback((id) => {
    setPage(id)
    setDrawer(false)
    history.replaceState(null, '', `#${id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Reaktif: tombol back/forward dan perubahan hash manual
  useEffect(() => {
    const onHash = () => {
      const id = location.hash.slice(1)
      if (id in TITLES) setPage(id)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Drawer: tutup saat layar melebar melewati breakpoint, Escape, dan kunci scroll
  useEffect(() => {
    if (!drawer) return
    const mq = window.matchMedia('(min-width: 1025px)')
    const onMq = (e) => { if (e.matches) setDrawer(false) }
    const onKey = (e) => { if (e.key === 'Escape') setDrawer(false) }
    mq.addEventListener('change', onMq)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      mq.removeEventListener('change', onMq)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [drawer])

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
              <h1>Bloom <em>Nocturne</em></h1>
              <p>Enterprise Assets · v3.0</p>
            </div>
          </div>
          <Sidebar sections={NAV} value={page} onChange={go} label="Dokumentasi design system" />
          <div style={{ padding: '18px 12px 0', fontSize: 12.5, color: 'var(--bloom-text-muted)', lineHeight: 1.6 }}>
            Asset design untuk website & aplikasi enterprise: tokens, komponen React, pola, dan template.
          </div>
        </aside>

        <div className="docs-main">
          <Topbar
            left={(
              <>
                <button
                  className="docs-menu-btn"
                  aria-label="Buka menu navigasi"
                  aria-expanded={drawer}
                  onClick={() => setDrawer(true)}
                >☰</button>
                <span className="docs-breadcrumb-root">
                  <Breadcrumb items={[{ label: 'Bloom Nocturne' }, { label: TITLES[page] }]} />
                </span>
                <b className="docs-page-title">{TITLES[page]}</b>
              </>
            )}
            right={(
              <div className="topbar-actions">
                <a className="b-btn b-btn--ghost b-btn--sm topbar-github" href="https://github.com/thoriqafa/tema-bloom-life-react" target="_blank" rel="noreferrer">GitHub ↗</a>
                <Button variant="secondary" size="sm" onClick={() => setDark((d) => !d)} aria-pressed={dark} aria-label="Ganti tema terang/gelap">
                  {dark ? '☀' : '☾'}<span className="topbar-theme-label">{dark ? ' Bone' : ' Nocturne'}</span>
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
            Bloom Nocturne — enterprise design assets: tokens, komponen UI React, patterns & templates. Mode gelap Nocturne, mode terang Bone. Lisensi MIT.
          </footer>
        </div>

        <nav className="mobile-nav" aria-label="Navigasi dokumentasi">
          {MOBILE_NAV.map(({ id, label, icon }) => (
            <button key={id} aria-current={page === id ? 'page' : undefined} onClick={() => go(id)}>
              <span className="mobile-nav__icon" aria-hidden="true">{icon}</span>
              {label}
            </button>
          ))}
        </nav>

        <AnimatePresence>
          {drawer && (
            <>
              <motion.div
                className="docs-drawer-backdrop"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setDrawer(false)}
              />
              <motion.aside
                className="docs-drawer"
                role="dialog" aria-modal="true" aria-label="Menu navigasi"
                initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
                transition={{ duration: 0.26, ease: [0.2, 0, 0, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={{ left: 0.6, right: 0 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80 || info.velocity.x < -500) setDrawer(false)
                }}
              >
                <div className="docs-drawer__head">
                  <div className="docs-brand" style={{ borderBottom: 'none', marginBottom: 0, padding: 0 }}>
                    <div className="docs-logo" aria-hidden="true">B</div>
                    <div>
                      <h1>Bloom <em>Nocturne</em></h1>
                      <p>Enterprise Assets · v3.0</p>
                    </div>
                  </div>
                  <button className="b-icon-btn" aria-label="Tutup menu" onClick={() => setDrawer(false)}>✕</button>
                </div>
                <Sidebar sections={NAV} value={page} onChange={go} label="Dokumentasi design system" />
                <div className="docs-drawer__note">
                  Asset design untuk website & aplikasi enterprise: tokens, komponen React, pola, dan template.
                  Geser menu ini ke kiri untuk menutup.
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
        <Toasts items={toasts} onDismiss={(id) => setToasts((t) => t.filter((x) => x.id !== id))} />
      </div>
    </MotionConfig>
  )
}

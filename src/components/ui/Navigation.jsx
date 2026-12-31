import { motion } from 'framer-motion'

/** Tabs — items: [{ id, label }], value, onChange. Animated indicator. */
export function Tabs({ items, value, onChange, label = 'Tabs' }) {
  return (
    <div className="b-tabs" role="tablist" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          role="tab"
          aria-selected={value === item.id}
          className="b-tab"
          onClick={() => onChange(item.id)}
        >
          {item.label}
          {value === item.id && (
            <motion.span className="b-tab__indicator" layoutId="b-tab-indicator" transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }} />
          )}
        </button>
      ))}
    </div>
  )
}

/** Breadcrumb — items: [{ label, href? }]; last item is current page. */
export function Breadcrumb({ items }) {
  return (
    <nav className="b-breadcrumb" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={i} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
          {i > 0 && <span aria-hidden="true">/</span>}
          {i === items.length - 1 || !item.href
            ? <span aria-current={i === items.length - 1 ? 'page' : undefined}>{item.label}</span>
            : <a href={item.href}>{item.label}</a>}
        </span>
      ))}
    </nav>
  )
}

/** Pagination — page (1-based), totalPages, onChange. */
export function Pagination({ page, totalPages, onChange }) {
  const pages = []
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) pages.push(p)
    else if (pages[pages.length - 1] !== '…') pages.push('…')
  }
  return (
    <nav className="b-pagination" aria-label="Pagination">
      <button className="b-page" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Halaman sebelumnya">‹</button>
      {pages.map((p, i) => p === '…'
        ? <span key={`e${i}`} className="b-page__ellipsis" aria-hidden="true">…</span>
        : (
          <button key={p} className="b-page b-page--num" aria-current={p === page ? 'page' : undefined} onClick={() => onChange(p)}>
            {p}
          </button>
        ))}
      <button className="b-page" disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Halaman berikutnya">›</button>
    </nav>
  )
}

/**
 * Sidebar — sections: [{ label?, items: [{ id, label, icon? }] }]
 * value: active item id, onChange(id).
 */
export function Sidebar({ sections, value, onChange, label = 'Navigasi utama' }) {
  return (
    <nav className="b-sidebar" aria-label={label}>
      {sections.map((section, si) => (
        <div key={si}>
          {section.label && <div className="b-sidebar__section">{section.label}</div>}
          {section.items.map((item) => (
            <button
              key={item.id}
              className="b-navitem"
              aria-current={value === item.id ? 'page' : undefined}
              onClick={() => onChange(item.id)}
            >
              {item.icon && <span aria-hidden="true">{item.icon}</span>}
              {item.label}
            </button>
          ))}
        </div>
      ))}
    </nav>
  )
}

/** Topbar — left/right slots with spacer. */
export function Topbar({ left, right, children }) {
  return (
    <header className="b-topbar">
      {left}
      {children}
      <div className="b-topbar__spacer" />
      {right}
    </header>
  )
}

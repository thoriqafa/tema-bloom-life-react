/** Badge — tone: neutral | brand | success | warning | danger | info. */
export function Badge({ tone = 'neutral', dot = false, children }) {
  return (
    <span className={`b-badge b-badge--${tone}`}>
      {dot && <span className="b-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  )
}

/** Card with optional header/footer slots. */
export function Card({ title, subtitle, actions, footer, children, className = '' }) {
  return (
    <section className={`b-card ${className}`}>
      {(title || actions) && (
        <header className="b-card__header">
          <div>
            {title && <h3 className="b-card__title">{title}</h3>}
            {subtitle && <p className="b-card__subtitle">{subtitle}</p>}
          </div>
          {actions}
        </header>
      )}
      <div className="b-card__body">{children}</div>
      {footer && <footer className="b-card__footer">{footer}</footer>}
    </section>
  )
}

/** StatCard — KPI metric with optional delta. deltaDirection: up | down. */
export function StatCard({ label, value, delta, deltaDirection = 'up', deltaNote }) {
  return (
    <section className="b-card b-stat" aria-label={label}>
      <span className="b-stat__label">{label}</span>
      <span className="b-stat__value">{value}</span>
      {delta && (
        <span className={`b-stat__delta b-stat__delta--${deltaDirection}`}>
          {deltaDirection === 'up' ? '▲' : '▼'} {delta}
          {deltaNote && <span> {deltaNote}</span>}
        </span>
      )}
    </section>
  )
}

/** EmptyState for lists/tables without data. */
export function EmptyState({ icon = '○', title, description, action }) {
  return (
    <div className="b-empty">
      <div className="b-empty__icon" aria-hidden="true">{icon}</div>
      <p className="b-empty__title">{title}</p>
      {description && <p className="b-empty__desc">{description}</p>}
      {action}
    </div>
  )
}

/** Skeleton loading placeholder. */
export function Skeleton({ width = '100%', height = 16, style }) {
  return <div className="b-skeleton" aria-hidden="true" style={{ width, height, ...style }} />
}

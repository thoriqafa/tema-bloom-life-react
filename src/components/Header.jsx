export default function Header({ page }) {
  return (
    <header className="topbar">
      <p className="breadcrumb">
        My workspace <span aria-hidden="true">·</span> <strong>{page}</strong>
      </p>
      <div className="topbar-right">
        <label className="search">
          <span aria-hidden="true">⌕</span>
          <input type="search" placeholder="Search your garden…" aria-label="Search" />
        </label>
        <span className="avatar" aria-label="Emma">E</span>
      </div>
    </header>
  )
}

import { Link, NavLink } from 'react-router-dom'
import mark from '../assets/home/mark.svg'
import './SiteNav.css'

// Shared header for the inner pages: wyvern top-left (home), three links
// top-right. Pages sit on plain white beneath it.
const links = [
  { to: '/work', label: 'Work' },
  { to: '/writing', label: 'Writing' },
  { to: '/information', label: 'Information' },
]

export function SiteNav() {
  return (
    <header className="sn">
      <Link to="/" className="sn-logo" aria-label="Joey Pescatore, home">
        <img src={mark} width={24} height={26} alt="" />
      </Link>
      <nav className="sn-links" aria-label="Primary">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => `sn-link${isActive ? ' is-active' : ''}`}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

// White page: nav + a centered column. Work / Writing / Information all use it.
export function PageShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="ps">
      <SiteNav />
      <main className={`ps-column${wide ? ' ps-column--wide' : ''}`}>{children}</main>
    </div>
  )
}

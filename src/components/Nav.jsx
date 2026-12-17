import { NavLink, useLocation } from 'react-router-dom'
import { profile } from '../data/resume.js'

const links = [
  { to: '/', label: 'About', end: true },
  { to: '/resume', label: 'Resume' },
  { to: '/portfolio', label: 'Portfolio' },
]

export default function Nav() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const dark = path === '/portfolio'

  return (
    <header className={`topbar ${dark ? 'topbar--dark' : ''}`}>
      <NavLink to="/" className="topbar__logo">
        {profile.name}
      </NavLink>
      <nav className="topbar__menu">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) => (isActive ? 'is-active' : '')}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

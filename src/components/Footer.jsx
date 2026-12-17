import { useLocation } from 'react-router-dom'
import { profile, home } from '../data/resume.js'

// "Let's talk." closes every page. Its look follows the page above it.
export default function Footer() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const variant = path === '/' ? 'tall' : path === '/portfolio' ? 'light' : 'dark'
  const year = new Date().getFullYear()

  return (
    <footer className={`foot foot--${variant}`}>
      <h2>Let’s talk.</h2>
      <p>
        {variant === 'dark' ? (
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        ) : (
          <>
            {home.roles} · <a href={`mailto:${profile.email}`}>Email</a>
          </>
        )}{' '}
        ·{' '}
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </p>
      <p className="foot__meta">
        © {year} {profile.name}
      </p>
    </footer>
  )
}

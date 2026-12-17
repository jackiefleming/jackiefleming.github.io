import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProjectThumb from './ProjectThumb.jsx'

// How long the "button press" plays before the detail page opens (ms).
const PRESS_MS = 240

export default function ProjectCard({ project, className = '' }) {
  const navigate = useNavigate()
  const [pressed, setPressed] = useState(false)
  const live = project.status === 'live'
  const href = `/portfolio/${project.slug}`

  function handleClick(e) {
    e.preventDefault()
    setPressed(true)
    setTimeout(() => {
      setPressed(false)
      if (live) navigate(href)
    }, PRESS_MS)
  }

  return (
    <a
      href={href}
      className={`proj ${pressed ? 'is-pressed' : ''} ${live ? '' : 'is-soon'} ${className}`}
      onClick={handleClick}
      aria-disabled={live ? undefined : 'true'}
    >
      <ProjectThumb project={project}>
        {!live && <span className="soon">Coming soon</span>}
      </ProjectThumb>
      {project.tags && <p className="proj__tags">{project.tags.join(' | ')}</p>}
      <p className="proj__desc">{live ? project.blurb : 'Coming soon.'}</p>
      {live && <span className="proj__more">Learn more →</span>}
    </a>
  )
}

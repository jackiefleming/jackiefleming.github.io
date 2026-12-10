import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProjectArt from './ProjectArt.jsx'

// How long the "button press" plays before the detail page opens (ms).
const PRESS_MS = 220

export default function ProjectCard({ project }) {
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

  const className = `pcard ${pressed ? 'is-pressed' : ''} ${live ? '' : 'is-soon'}`
  const inner = (
    <>
      <div className="pcard__art">
        <ProjectArt slug={project.slug} colors={project.colors} />
        {!live && <span className="pcard__badge">Coming soon</span>}
      </div>
      <div className="pcard__caption">
        <h2 className="pcard__title">{project.title}</h2>
        {live && <span className="pcard__cta" aria-hidden="true">→</span>}
      </div>
    </>
  )

  // Live projects are real links (keyboard + screen readers work as normal);
  // "coming soon" ones still press, but don't go anywhere.
  return live ? (
    <a href={href} className={className} onClick={handleClick}>
      {inner}
    </a>
  ) : (
    <button type="button" className={className} onClick={handleClick} aria-disabled="true">
      {inner}
    </button>
  )
}

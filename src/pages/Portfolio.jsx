import { projects } from '../data/portfolio.js'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Portfolio() {
  return (
    <div className="pf">
      <header className="pf__intro">
        <h1>Portfolio</h1>
        <p>Some of my latest work…</p>
      </header>
      <div className="pgrid pf__grid">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  )
}

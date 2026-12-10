import { projects } from '../data/portfolio.js'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Portfolio() {
  return (
    <section className="container page">
      <header className="page__head">
        <p className="page__eyebrow">Selected Work</p>
        <h1 className="page__title">Portfolio</h1>
        <p className="page__lead">
          Projects in analytics, automation, and AI. New work is added regularly.
        </p>
      </header>

      <div className="pgrid">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  )
}

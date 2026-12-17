import { profile, experience, education, competencies, school } from '../data/resume.js'
import Brand from '../components/Brand.jsx'

// Group back-to-back roles at the same company (e.g. two Old Navy roles).
function groupByBrand(jobs) {
  const groups = []
  jobs.forEach((job) => {
    const last = groups[groups.length - 1]
    if (last && last.brand === job.brand) last.roles.push(job)
    else groups.push({ brand: job.brand, org: job.org, location: job.location, roles: [job] })
  })
  return groups
}

function Role({ title, when, points = [] }) {
  return (
    <div className="rs-role">
      <h3>{title}</h3>
      <p className="rs-role__when">{when}</p>
      {points.length > 0 && (
        <ul>
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Row({ brand, captions, children }) {
  return (
    <article className="rs-row">
      <div className="rs-row__brand">
        <Brand id={brand} />
        <small>
          {captions.map((c, i) => (
            <span key={c}>
              {i > 0 && <br />}
              {c}
            </span>
          ))}
        </small>
      </div>
      <div>{children}</div>
    </article>
  )
}

export default function Resume() {
  return (
    <div className="resume-page">
      <header className="rs-head">
        <h1>Resume</h1>
        <p className="rs-head__meta">MBA Candidate · Finance &amp; Analytics · Graduating April 2027</p>
        <p className="rs-head__lead">{profile.intro}</p>
      </header>

      <section className="rs-section">
        <h2>Experience</h2>
        {groupByBrand(experience).map((g) => (
          <Row key={g.brand + g.roles[0].date} brand={g.brand} captions={[...g.org, g.location]}>
            {g.roles.map((r) => (
              <Role key={r.role} title={r.role} when={r.date} points={r.points} />
            ))}
          </Row>
        ))}
      </section>

      <section className="rs-section">
        <h2>Education</h2>
        <Row brand={school.brand} captions={[school.location]}>
          {education.map((ed) => (
            <Role key={ed.degree} title={ed.degree} when={ed.line} points={ed.details} />
          ))}
        </Row>
      </section>

      <section className="rs-section">
        <h2>Toolkit</h2>
        <ul className="rs-tags">
          {competencies.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

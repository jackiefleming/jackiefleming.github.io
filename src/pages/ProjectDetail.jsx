import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/portfolio.js'
import ProjectThumb from '../components/ProjectThumb.jsx'
import Portfolio from './Portfolio.jsx'

const num = (i) => String(i).padStart(2, '0')

// A visible slot for content that hasn't been added yet.
function Todo({ text }) {
  return <p className="pd-todo">{text}</p>
}

// **bold** and `code` inside copy.
function rich(text) {
  if (typeof text !== 'string') return text
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) =>
    part.startsWith('**') ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : part.startsWith('`') ? (
      <code key={i}>{part.slice(1, -1)}</code>
    ) : (
      part
    ),
  )
}

// An image; if the file isn't there yet, a labeled slot shows instead.
function Figure({ block }) {
  const [missing, setMissing] = useState(false)
  const cls = ['pd-figure', block.full && 'pd-figure--full', block.wide && 'pd-figure--wide',
    block.tall && 'pd-figure--tall', block.phone && 'pd-figure--phone'].filter(Boolean).join(' ')
  const img = <img src={block.src} alt={block.alt ?? block.caption} onError={() => setMissing(true)} />
  return (
    <figure className={cls}>
      {!block.src || missing ? (
        <div className="pd-figure__slot">{block.todo ?? 'Image coming'}</div>
      ) : block.zoom ? (
        <a href={block.src} target="_blank" rel="noreferrer" className="pd-figure__zoom">
          {img}
        </a>
      ) : (
        img
      )}
      {block.caption && (
        <figcaption>
          {block.caption}
          {block.src && block.zoom && !missing && <span className="no-print"> · Click to open full size.</span>}
        </figcaption>
      )}
    </figure>
  )
}

function Block({ block }) {
  switch (block.type) {
    case 'p':
      return <p className="pd-p">{rich(block.text)}</p>
    case 'quote':
      return <blockquote className="pd-quote">{block.text}</blockquote>
    case 'h4':
      return <h4 className="pd-h4">{block.text}</h4>
    case 'list':
      return (
        <div className="pd-listwrap">
          {block.title && <p className="pd-list__title">{block.title}</p>}
          <ul className="pd-list">
            {block.items.map((it, i) => (
              <li key={i}>{rich(it)}</li>
            ))}
          </ul>
        </div>
      )
    case 'table': {
      const table = (
        <table className={`pd-table${block.compact ? ' pd-table--compact' : ''}`}>
          <thead>
            <tr>
              {block.columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((r, i) => (
              <tr key={i}>
                {r.map((cell, j) => (
                  <td
                    key={j}
                    className={
                      [block.mono?.includes(j) && 'pd-mono', block.nowrap?.includes(j) && 'pd-nowrap']
                        .filter(Boolean)
                        .join(' ') || undefined
                    }
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )
      if (block.framed) {
        return (
          <figure className="pd-figure pd-figure--table">
            <div className="pd-frame">{table}</div>
            {block.caption && <figcaption>{block.caption}</figcaption>}
          </figure>
        )
      }
      return (
        <div className="pd-tablewrap">
          {block.title && <p className="pd-list__title">{block.title}</p>}
          {table}
        </div>
      )
    }
    case 'download':
      return block.href ? (
        <p className="pd-download">
          <a href={block.href} download className="btn btn--ghost">
            ↓ {block.label}
          </a>
        </p>
      ) : (
        <Todo text={block.todo} />
      )
    case 'kv':
      return (
        <dl className="pd-kv">
          {block.rows.map((r) => (
            <div key={r.label} className="pd-kv__row">
              <dt>{r.label}</dt>
              <dd>{r.value ?? <Todo text={r.todo} />}</dd>
            </div>
          ))}
        </dl>
      )
    case 'figure':
      return <Figure block={block} />
    case 'todo':
      return <Todo text={block.text} />
    case 'sub':
      return (
        <div className="pd-sub">
          <h3 className="pd-sub__heading">{block.heading}</h3>
          {block.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>
      )
    default:
      return null
  }
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug && p.status === 'live')

  // Unknown or not-yet-published project: show the portfolio grid instead.
  if (!project) return <Portfolio />

  const { detail, colors } = project
  const title = detail.title ?? project.title

  return (
    <article className="container page pdetail" style={{ '--chip': colors.bg }}>
      <div className="pdetail__bar no-print">
        <Link to="/portfolio" className="pdetail__back">
          ← All projects
        </Link>
      </div>

      <header className="pdetail__head">
        <div className="pdetail__intro">
          <h1 className="page__title">{title}</h1>
          <p className="page__lead">{detail.summary}</p>
        </div>
        <div className="pdetail__hero">
          <ProjectThumb project={project} showTitle={false} />
        </div>
      </header>

      {/* 01 Overview */}
      <section className="pd-section">
        <div className="section__head">
          <span className="section__index">{num(1)}</span>
          <h2 className="section__title">Overview</h2>
        </div>
        <Block block={{ type: 'kv', rows: detail.overview }} />
        {detail.link && (
          <p className="pd-link">
            <a href={detail.link.href} target="_blank" rel="noreferrer" className="btn btn--primary">
              {detail.link.label} ↗
            </a>
            <span className="pd-link__url">{detail.link.href}</span>
          </p>
        )}
        {detail.overviewBlocks?.map((b, i) => (
          <Block key={i} block={b} />
        ))}
      </section>

      {detail.sections.map((s, i) => (
        <section key={s.heading} className="pd-section">
          <div className="section__head">
            <span className="section__index">{num(i + 2)}</span>
            <h2 className="section__title">{s.heading}</h2>
          </div>
          {s.blocks.map((b, j) => (
            <Block key={j} block={b} />
          ))}
        </section>
      ))}

      <div className="pdetail__foot no-print">
        <Link to="/portfolio" className="pdetail__back">
          ← All projects
        </Link>
        <button type="button" className="btn btn--ghost" onClick={() => window.print()}>
          Save as PDF
        </button>
      </div>
    </article>
  )
}

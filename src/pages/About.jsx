import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { home, strengths } from '../data/resume.js'
import { projects } from '../data/portfolio.js'
import Brand from '../components/Brand.jsx'
import ProjectCard from '../components/ProjectCard.jsx'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const narrow = () => window.innerWidth <= 760

// Silver shears that slide in, snip, and cut "chaos." in half.
function Shears({ svgRef }) {
  return (
    <svg className="shears" ref={svgRef} viewBox="-275 -80 470 160" aria-hidden="true">
      <defs>
        <linearGradient id="silver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfbfb" />
          <stop offset=".45" stopColor="#d3d6da" />
          <stop offset=".56" stopColor="#a7acb2" />
          <stop offset="1" stopColor="#eef0f2" />
        </linearGradient>
      </defs>
      {/* lower half: big finger loop */}
      <g className="blade" data-blade="b">
        <path className="s" d="M14 -3 L-266 0 C-190 8 -80 17 14 12 Z" />
        <path className="s" d="M-6 2 L8 0 C40 8 60 22 76 32 L68 46 C50 36 28 24 -6 12 Z" />
        <path
          className="s"
          fillRule="evenodd"
          d="M66 46 a60 30 0 1 0 120 0 a60 30 0 1 0 -120 0 Z M82 46 a44 17 0 1 0 88 0 a44 17 0 1 0 -88 0 Z"
        />
      </g>
      {/* upper half: smaller thumb loop */}
      <g className="blade" data-blade="t">
        <path className="s" d="M14 3 L-266 0 C-190 -8 -80 -17 14 -12 Z" />
        <path className="l" d="M-200 -3 L-40 -6" />
        <path className="s" d="M-6 -2 L8 0 C36 -6 52 -16 66 -24 L60 -38 C44 -30 26 -20 -6 -12 Z" />
        <path
          className="s"
          fillRule="evenodd"
          d="M58 -38 a46 25 0 1 0 92 0 a46 25 0 1 0 -92 0 Z M72 -38 a32 13 0 1 0 64 0 a32 13 0 1 0 -64 0 Z"
        />
      </g>
      <circle className="s" cx="0" cy="0" r="8" />
      <path className="l" d="M-5 -3 L5 3" />
    </svg>
  )
}

// A nine-patch quilt block.
function NinePatch() {
  return (
    <svg className="suit__icon" viewBox="0 0 92 92" aria-hidden="true">
      <rect x="2" y="2" width="88" height="88" fill="#f7f6f1" stroke="#222120" strokeWidth="3" />
      <g fill="#222120">
        <rect x="2" y="2" width="29.3" height="29.3" />
        <rect x="60.7" y="2" width="29.3" height="29.3" />
        <rect x="31.3" y="31.3" width="29.4" height="29.4" />
        <rect x="2" y="60.7" width="29.3" height="29.3" />
        <rect x="60.7" y="60.7" width="29.3" height="29.3" />
      </g>
      <path d="M31.3 2 V90 M60.7 2 V90 M2 31.3 H90 M2 60.7 H90" fill="none" stroke="#222120" strokeWidth="2" />
    </svg>
  )
}

export default function About() {
  const pageRef = useRef(null)
  const cutRef = useRef(null)
  const shearsRef = useRef(null)
  const cosRef = useRef(null)

  // Fade sections in as they scroll into view.
  useEffect(() => {
    const els = pageRef.current.querySelectorAll('.reveal')
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.25 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // The shears cut "chaos." in half.
  useEffect(() => {
    const shears = shearsRef.current
    const top = shears.querySelector('[data-blade="t"]')
    const bottom = shears.querySelector('[data-blade="b"]')
    const [h1, h2] = cutRef.current.querySelectorAll('.cut__half')
    let stopped = false
    const animated = [shears, top, bottom, h1, h2]

    const split = () => {
      const opts = { duration: 420, easing: 'cubic-bezier(.2,1.4,.4,1)', fill: 'forwards' }
      h1.animate([{ transform: 'none' }, { transform: 'translate(-.03em,-.09em) rotate(-3deg)' }], opts)
      h2.animate([{ transform: 'none' }, { transform: 'translate(.05em,.1em) rotate(2.5deg)' }], opts)
    }
    const rest = narrow()
      ? { left: '18%', transform: 'translateY(45%) rotate(-8deg)' }
      : { left: '104%', transform: 'translateY(-62%) rotate(-12deg)' }

    async function run() {
      if (reduceMotion()) {
        Object.assign(shears.style, { opacity: 1, ...rest })
        split()
        return
      }
      await document.fonts.ready
      await wait(500)
      if (stopped) return
      shears.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill: 'forwards' })
      const snip = (el, a) =>
        el.animate(
          [{ transform: 'rotate(0deg)' }, { transform: `rotate(${a}deg)` }, { transform: 'rotate(0deg)' }],
          { duration: 330, iterations: 5, easing: 'ease-in-out' },
        )
      snip(top, -16)
      snip(bottom, 16)
      await shears.animate([{ left: '108%' }, { left: '-6%' }], {
        duration: 1650,
        easing: 'cubic-bezier(.45,0,.55,1)',
        fill: 'forwards',
      }).finished
      if (stopped) return
      split()
      await wait(380)
      if (stopped) return
      top.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-10deg)' }], { duration: 500, fill: 'forwards' })
      bottom.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(10deg)' }], { duration: 500, fill: 'forwards' })
      shears.animate([{ left: '-6%', transform: 'translateY(-50%)' }, rest], {
        duration: 1000,
        easing: 'cubic-bezier(.3,0,.2,1)',
        fill: 'forwards',
      })
    }
    run().catch(() => {})

    return () => {
      stopped = true
      animated.forEach((el) => el.getAnimations().forEach((a) => a.cancel()))
      shears.removeAttribute('style')
    }
  }, [])

  // Brand names drift at different speeds while scrolling (desktop only).
  useEffect(() => {
    if (reduceMotion() || narrow()) return
    const band = cosRef.current
    const names = [...band.querySelectorAll('.co')]
    let raf = 0
    const frame = () => {
      const y = band.getBoundingClientRect().top
      names.forEach((n) => (n.style.transform = `translateY(${y * parseFloat(n.dataset.speed)}px)`))
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(frame)
    }
    frame()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
      names.forEach((n) => (n.style.transform = ''))
    }
  }, [])

  const [line1, less, chaos] = home.headline
  const featured = projects.filter((p) => p.featured)

  return (
    <div className="home" ref={pageRef}>
      {/* Hero */}
      <section className="hero">
        <h1>
          {line1}
          <br />
          <span className="nowrap">
            {less}{' '}
            <span className="cut" ref={cutRef}>
              <span className="cut__word">{chaos}</span>
              <span className="cut__half cut__half--top" aria-hidden="true">
                {chaos}
              </span>
              <span className="cut__half cut__half--bottom" aria-hidden="true">
                {chaos}
              </span>
              <Shears svgRef={shearsRef} />
            </span>
          </span>
        </h1>
      </section>

      {/* One idea per screen */}
      <section className="idea">
        <p className="reveal">{home.intro}</p>
      </section>

      {/* Where I've worked */}
      <section className="cos" ref={cosRef}>
        <div className="cos__mid">
          <p className="cos__lead reveal">{home.brandsLead}</p>
        </div>
        {home.brands.map((b) => (
          <div key={b.id} className={`co co--${b.id}`} data-speed={b.speed}>
            <Brand id={b.id} />
            <small>{b.caption}</small>
          </div>
        ))}
      </section>

      {/* Things I do */}
      <section className="suits">
        <h2 className="reveal">Things I do</h2>
        <div className="suits__grid">
          {strengths.map((s) => (
            <div key={s.title} className="suit reveal">
              <NinePatch />
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest work */}
      <section className="work">
        <h2 className="reveal">Some of my latest work…</h2>
        <div className="pgrid">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} className="reveal" />
          ))}
        </div>
        <p className="work__all">
          <Link to="/portfolio">See all projects →</Link>
        </p>
      </section>
    </div>
  )
}

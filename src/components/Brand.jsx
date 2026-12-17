// Company names set in type that echoes each brand's own wordmark.
// These are simple type treatments, not official logo files.

function Bullseye() {
  return (
    <svg className="brand__bullseye" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill="currentColor" />
      <circle cx="50" cy="50" r="33" className="brand__hole" />
      <circle cx="50" cy="50" r="17" fill="currentColor" />
    </svg>
  )
}

const NAMES = {
  target: 'Target',
  westelm: 'west elm',
  sees: 'See’s Candies',
  gap: 'GAP',
  oldnavy: 'Old Navy',
  byu: 'BYU',
}

export default function Brand({ id }) {
  return (
    <span className={`brand brand--${id}`} aria-label={NAMES[id]}>
      {id === 'target' && <Bullseye />}
      {id === 'gap' ? <span className="brand__squeeze">GAP</span> : NAMES[id]}
    </span>
  )
}

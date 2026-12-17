// Flat thumbnail: the project's main color, a big circle in its partner color,
// and a small off-white diamond. Projects with a screenshot (thumb) show it instead,
// with the title on a color tab. Shared by the home page, Portfolio and project pages.
export default function ProjectThumb({ project, showTitle = true, children }) {
  const { colors, text, title, thumb } = project
  if (thumb) {
    return (
      <div className="thumb thumb--img" style={{ background: colors.bg, color: text }}>
        {children}
        <img src={thumb} alt="" loading="lazy" />
        {showTitle && <b style={{ background: colors.bg }}>{title}</b>}
      </div>
    )
  }
  return (
    <div className="thumb" style={{ background: colors.bg, color: text }}>
      {children}
      <i style={{ background: colors.fg }} />
      <u />
      {showTitle && <b>{title}</b>}
    </div>
  )
}

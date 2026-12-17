// Flat thumbnail: the project's main color, a big circle in its partner color,
// and a small off-white diamond. Shared by the home page, Portfolio and project pages.
export default function ProjectThumb({ project, showTitle = true, children }) {
  const { colors, text, title } = project
  return (
    <div className="thumb" style={{ background: colors.bg, color: text }}>
      {children}
      <i style={{ background: colors.fg }} />
      <u />
      {showTitle && <b>{title}</b>}
    </div>
  )
}

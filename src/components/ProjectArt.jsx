// Flat, geometric "vector minimalism" illustrations, one per project.
// Each uses the project's two complementary colors plus cream and ink.
// Shapes only: no gradients, no shading.

const CREAM = '#fdd6bd'
const INK = '#20303a'

function Sewing({ fg }) {
  return (
    <>
      {/* pattern piece */}
      <path d="M120 34 L196 50 L182 128 L106 118 Z" fill={CREAM} />
      <path d="M126 44 L186 57 L175 118 L114 110 Z" fill="none" stroke={fg} strokeWidth="3" strokeDasharray="7 6" />
      {/* spool */}
      <rect x="48" y="38" width="52" height="12" rx="3" fill={INK} />
      <rect x="54" y="50" width="40" height="66" fill={fg} />
      <rect x="54" y="62" width="40" height="5" fill={CREAM} opacity="0.55" />
      <rect x="54" y="80" width="40" height="5" fill={CREAM} opacity="0.55" />
      <rect x="54" y="98" width="40" height="5" fill={CREAM} opacity="0.55" />
      <rect x="48" y="116" width="52" height="12" rx="3" fill={INK} />
      {/* needle + thread */}
      <path d="M100 70 C 128 70, 132 96, 150 86" fill="none" stroke={fg} strokeWidth="3" />
      <rect x="142" y="60" width="5" height="52" rx="2.5" fill={INK} transform="rotate(32 144 86)" />
    </>
  )
}

function Financials({ fg }) {
  return (
    <>
      <rect x="40" y="30" width="96" height="100" rx="4" fill={CREAM} />
      <rect x="52" y="96" width="14" height="22" fill={fg} />
      <rect x="72" y="80" width="14" height="38" fill={fg} />
      <rect x="92" y="62" width="14" height="56" fill={fg} />
      <rect x="112" y="46" width="14" height="72" fill={INK} />
      <circle cx="170" cy="80" r="32" fill={CREAM} />
      <path d="M170 80 L170 48 A32 32 0 0 1 200 92 Z" fill={fg} />
      <path d="M170 80 L200 92 A32 32 0 0 1 160 110 Z" fill={INK} />
    </>
  )
}

function Video({ fg }) {
  return (
    <>
      <rect x="44" y="36" width="152" height="92" rx="10" fill={CREAM} />
      <circle cx="120" cy="82" r="28" fill={fg} />
      <path d="M112 68 L136 82 L112 96 Z" fill={INK} />
      {[56, 76, 96, 116, 136, 156, 176].map((x) => (
        <rect key={x} x={x} y="42" width="8" height="8" rx="1.5" fill={INK} />
      ))}
      {[56, 76, 96, 116, 136, 156, 176].map((x) => (
        <rect key={x} x={x} y="114" width="8" height="8" rx="1.5" fill={INK} />
      ))}
    </>
  )
}

function AdImages({ fg }) {
  return (
    <>
      <rect x="58" y="28" width="124" height="104" fill={CREAM} />
      <rect x="68" y="38" width="104" height="72" fill={fg} />
      <circle cx="148" cy="58" r="11" fill={CREAM} />
      <path d="M68 110 L102 70 L128 98 L144 82 L172 110 Z" fill={INK} />
      <rect x="68" y="118" width="58" height="6" fill={INK} />
    </>
  )
}

function Notebook({ fg }) {
  return (
    <>
      <rect x="58" y="30" width="88" height="104" rx="4" fill={CREAM} />
      <rect x="58" y="30" width="14" height="104" fill={fg} />
      {[52, 68, 84, 100].map((y) => (
        <rect key={y} x="84" y={y} width="48" height="5" rx="2.5" fill={INK} opacity="0.75" />
      ))}
      {/* sparkle */}
      <path d="M172 40 L180 62 L202 70 L180 78 L172 100 L164 78 L142 70 L164 62 Z" fill={fg} />
      <path d="M190 104 L194 114 L204 118 L194 122 L190 132 L186 122 L176 118 L186 114 Z" fill={INK} />
    </>
  )
}

function Workflow({ fg }) {
  return (
    <>
      <path d="M62 80 L112 50 M62 80 L112 110 M112 50 L160 80 M112 110 L160 80" stroke={INK} strokeWidth="4" fill="none" />
      <circle cx="62" cy="80" r="16" fill={fg} />
      <circle cx="112" cy="50" r="14" fill={CREAM} />
      <circle cx="112" cy="110" r="14" fill={CREAM} />
      {/* container stack */}
      <rect x="152" y="58" width="44" height="14" fill={fg} />
      <rect x="152" y="74" width="44" height="14" fill={CREAM} />
      <rect x="152" y="90" width="44" height="14" fill={fg} />
    </>
  )
}

function Skills({ fg }) {
  return (
    <>
      <rect x="54" y="88" width="40" height="40" fill={fg} />
      <rect x="98" y="88" width="40" height="40" fill={CREAM} />
      <rect x="76" y="44" width="40" height="40" fill={CREAM} />
      <path d="M142 128 L166 84 L190 128 Z" fill={INK} />
      {/* spark */}
      <path d="M168 34 L174 50 L190 56 L174 62 L168 78 L162 62 L146 56 L162 50 Z" fill={fg} />
    </>
  )
}

function LocalLLM({ fg }) {
  const pins = [62, 76, 90, 104]
  return (
    <>
      <rect x="66" y="46" width="72" height="72" rx="6" fill={CREAM} />
      <rect x="84" y="64" width="36" height="36" rx="3" fill={fg} />
      {pins.map((p) => (
        <g key={p}>
          <rect x={p + 12} y="34" width="5" height="12" fill={CREAM} />
          <rect x={p + 12} y="118" width="5" height="12" fill={CREAM} />
          <rect x="54" y={p - 2} width="12" height="5" fill={CREAM} />
          <rect x="138" y={p - 2} width="12" height="5" fill={CREAM} />
        </g>
      ))}
      <path d="M150 60 L176 48 M150 82 L176 82 M150 104 L176 116" stroke={fg} strokeWidth="3" />
      <circle cx="182" cy="46" r="7" fill={fg} />
      <circle cx="182" cy="82" r="7" fill={INK} />
      <circle cx="182" cy="118" r="7" fill={fg} />
    </>
  )
}

const ART = {
  'sewing-patterns': Sewing,
  'financial-statements-analytics': Financials,
  'ai-video': Video,
  'ai-ad-images': AdImages,
  notebooklm: Notebook,
  'n8n-docker': Workflow,
  'claude-skills': Skills,
  'local-llm': LocalLLM,
}

export default function ProjectArt({ slug, colors }) {
  const Art = ART[slug]
  return (
    <svg viewBox="0 0 240 160" role="img" aria-hidden="true" className="project-art">
      <rect width="240" height="160" fill={colors.bg} />
      {Art && <Art fg={colors.fg} />}
    </svg>
  )
}

// Signature element for the hero: a cartographer-style skyline of the
// peaks actually visible from the Kathmandu Valley rim (e.g. from
// Nagarkot), labeled the way a field sketch or trail map would —
// leader lines and elevations, not decoration.

const peaks = [
  { name: 'Langtang Lirung', elevation: '7,227m', x: 260 },
  { name: 'Dorje Lakpa', elevation: '6,966m', x: 520 },
  { name: 'Ganesh Himal', elevation: '7,422m', x: 840 },
  { name: 'Everest', elevation: '8,849m — visible on clear days', x: 1140 },
]

export default function HorizonIllustration() {
  return (
    <svg
      className="horizon"
      viewBox="0 0 1400 340"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Illustrated skyline of the Himalayan peaks visible from the Kathmandu Valley rim, including Langtang Lirung and Everest"
    >
      {/* distant peak line */}
      <path
        d="M0 210 L90 150 L180 195 L260 100 L340 190 L430 140 L520 70 L610 175 L700 130 L780 165
           L840 60 L905 170 L980 150 L1060 195 L1140 40 L1220 185 L1300 150 L1400 200"
        stroke="var(--color-terrace)"
        strokeOpacity="0.55"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* foreground hill line, filled */}
      <path
        d="M0 340 L0 260 L120 220 L240 255 L360 210 L480 245 L600 205 L720 235 L840 200
           L960 240 L1080 215 L1200 250 L1320 220 L1400 245 L1400 340 Z"
        fill="var(--color-forest)"
      />

      {/* leader lines + labels for named peaks */}
      {peaks.map((peak) => (
        <g key={peak.name} className="horizon__peak">
          <line x1={peak.x} y1="205" x2={peak.x} y2="30" stroke="var(--color-ink-soft)" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx={peak.x} cy="205" r="2.5" fill="var(--color-marigold)" />
          <text x={peak.x} y="22" className="horizon__peak-name">
            {peak.name}
          </text>
          <text x={peak.x} y="38" className="horizon__peak-elevation">
            {peak.elevation}
          </text>
        </g>
      ))}
    </svg>
  )
}

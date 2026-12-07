/** A wireframe cube standing on a rotation dial, drawn in single-weight lines like an instrument panel. */
const INK = '#101316'

export default function HeroCube() {
  return (
    <svg
      viewBox="0 0 400 360"
      className="h-auto w-full max-w-[460px] overflow-visible"
      role="img"
      aria-label="Wireframe cube on a rotation dial"
    >
      <defs>
        <filter id="cube-shadow" x="-30%" y="-100%" width="160%" height="300%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* Soft shadow on the floor and the dial around it */}
      <ellipse cx="200" cy="276" rx="78" ry="13" fill={INK} fillOpacity="0.28" filter="url(#cube-shadow)" />
      <ellipse cx="200" cy="278" rx="150" ry="40" fill="none" stroke={INK} strokeWidth="1.4" />
      <path d="M163 316.6A150 40 0 0 0 237 316.6" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="butt" />

      {/* The cube: hidden edges are faint, visible edges solid */}
      <g fill="none" stroke={INK} strokeLinejoin="round">
        <path d="M200 168L200 70M200 168L115 217M200 168L285 217" strokeWidth="1" strokeOpacity="0.3" />
        <path d="M200 70L285 119V217L200 266L115 217V119Z" strokeWidth="2.4" />
        <path d="M200 168L115 119M200 168L285 119M200 168V266" strokeWidth="2.4" />
      </g>
    </svg>
  )
}

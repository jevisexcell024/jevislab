import { studioAreas, studioIntro } from '../content/studio'

// Composition grid for the wide layout (the SVG and the text blocks share it)
const W = 1100
const H = 800
const CX = 800
const CY = 400
const RING = 360
const DISC = 270
const LINE_FROM = 340

/** Where the ring meets each area's connecting line. */
function nodes(count: number) {
  const top = 100
  const bottom = 700
  return Array.from({ length: count }, (_, i) => {
    const y = top + ((bottom - top) / (count - 1)) * i
    const x = CX - Math.sqrt(RING * RING - (y - CY) * (y - CY))
    return { x, y }
  })
}

export default function Studio() {
  const points = nodes(studioAreas.length)
  const [solutionTitle, ...solutionRest] = studioIntro.closing.split('. ')

  return (
    <section id="studio" aria-labelledby="studio-heading" className="about-bg overflow-hidden text-black">
      <div className="wrap section-pad">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div>
            <p className="font-soft text-[14px] font-semibold uppercase tracking-[0.14em]">{studioIntro.eyebrow}</p>
            <h2
              id="studio-heading"
              className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] tracking-[-0.035em]"
            >
              <span className="block font-normal text-stone">Four areas,</span>
              <span className="block font-semibold">one studio</span>
            </h2>
          </div>
          <p className="max-w-[18rem] text-sm leading-snug text-stone">{studioIntro.text}</p>
        </div>

        {/* Wide layout: areas on the left, joined to a ring that wraps the solution disc */}
        <div data-reveal className="relative mx-auto mt-10 hidden w-full max-w-[1100px] xl:block" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              {/* Blue from the reference: light at the crisp left edge, deepening, then dissolving softly to the right */}
              <linearGradient id="studio-disc" gradientUnits="userSpaceOnUse" x1={CX - DISC} y1="0" x2={CX + DISC} y2="0">
                <stop offset="0" stopColor="#DCE8FD" />
                <stop offset="0.22" stopColor="#A9C4FA" />
                <stop offset="0.5" stopColor="#4F82EE" />
                <stop offset="0.8" stopColor="#7DA3F5" />
                <stop offset="1" stopColor="#A9C4FA" stopOpacity="0.55" />
              </linearGradient>
              <filter id="studio-soft" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="1.2" />
              </filter>
            </defs>
            <circle cx={CX} cy={CY} r={DISC} fill="url(#studio-disc)" filter="url(#studio-soft)" />
            <path d={`M ${CX} ${CY - RING} A ${RING} ${RING} 0 0 0 ${CX} ${CY + RING}`} fill="none" stroke="#101316" strokeWidth="1.8" />
            {points.map(({ x, y }) => (
              <g key={y}>
                <line x1={LINE_FROM} y1={y} x2={x} y2={y} stroke="#101316" strokeWidth="1.8" />
                <circle cx={x} cy={y} r="5" fill="#101316" />
              </g>
            ))}
          </svg>

          {studioAreas.map((area, index) => (
            <article
              key={area.title}
              className="absolute w-[30%]"
              style={{ left: 0, top: `${(points[index].y / H) * 100}%`, transform: 'translateY(-62px)' }}
            >
              <h3 className="font-display text-[26px] font-medium leading-[1.08] tracking-[-0.02em]">{area.title}</h3>
              <p className="mt-6 max-w-[17rem] text-[13px] leading-snug text-stone">{area.text}</p>
            </article>
          ))}

          {/* Frosted glass over the right of the disc, so the colour behind it reads as soft and blurred */}
          <div aria-hidden="true" className="glass-pane" style={{ left: '73%', right: 0, top: '8%', bottom: '8%' }} />

          <div className="absolute w-[20%]" style={{ left: '77%', top: '40%' }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink">Why one studio</p>
            <p className="mt-4 font-display text-[28px] font-medium leading-[1.1] tracking-[-0.02em]">
              {solutionTitle}.
            </p>
            <p className="mt-4 text-[13px] leading-snug text-ink">{solutionRest.join('. ')}</p>
          </div>
        </div>

        {/* Narrower screens: a simple stacked list with the same pieces */}
        <div data-reveal className="mt-12 xl:hidden">
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {studioAreas.map((area) => (
              <li key={area.title} className="border-t border-black/40 pt-5">
                <h3 className="font-display text-[26px] font-medium leading-[1.08] tracking-[-0.02em]">
                  {area.title}
                </h3>
                <p className="mt-3 max-w-[26rem] text-[15px] leading-snug text-stone">{area.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 bg-[linear-gradient(135deg,#DCE8FD_0%,#86AAF5_100%)] p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink">Why one studio</p>
            <p className="mt-4 max-w-[30rem] font-display text-[26px] font-medium leading-[1.1] tracking-[-0.02em]">
              {solutionTitle}.
            </p>
            <p className="mt-4 max-w-[30rem] text-[15px] leading-snug text-ink">{solutionRest.join('. ')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

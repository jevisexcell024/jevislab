import { useEffect, useRef, useState } from 'react'
import { CodeXml, DatabaseBackup, Eye, FileCheck, LockKeyhole, Undo2, type LucideIcon } from 'lucide-react'
import { commitments, processIntro, processStages } from '../content/process'
import ExplodedStack from './ExplodedStack'

// One icon per commitment, in the same order as the list in content/process.ts
const COMMITMENT_ICONS: LucideIcon[] = [CodeXml, LockKeyhole, FileCheck, DatabaseBackup, Undo2, Eye]

// ---- The flow diagram -------------------------------------------------------------------------
// One line runs through all eight stages, turns back on itself, and carries on: the cycle repeats.
// The turns sit outside the text columns, and the return run sits in the gap between the two rows,
// so the line never crosses any words.

const W = 1290
const H = 740
const ROW1 = 92
const MID = 322
const ROW2 = 522
const R = 40 // corner radius of the elbows
const XR = 1246
const XL = 50
const COLS = [112, 392, 672, 952]
const TEXT_W = 232 // width of each text block, in the same units as the drawing
const LINE = '#FFFFFF'

// Square for start and end, diamonds for the two checkpoints, circles for the rest
type Kind = 'square' | 'circle' | 'diamond'
const KINDS: Kind[] = ['square', 'circle', 'circle', 'diamond', 'diamond', 'circle', 'circle', 'square']

const positions = processStages.map((_, i) => ({
  x: COLS[i % 4],
  y: i < 4 ? ROW1 : ROW2,
}))

const PATH = [
  `M 0 ${ROW1}`,
  `H ${XR - R}`,
  `Q ${XR} ${ROW1} ${XR} ${ROW1 + R}`,
  `V ${MID - R}`,
  `Q ${XR} ${MID} ${XR - R} ${MID}`,
  `H ${XL + R}`,
  `Q ${XL} ${MID} ${XL} ${MID + R}`,
  `V ${ROW2 - R}`,
  `Q ${XL} ${ROW2} ${XL + R} ${ROW2}`,
  `H ${W}`,
].join(' ')

const pct = (n: number, of: number) => `${(n / of) * 100}%`

function Node({ x, y, kind, on, delay }: { x: number; y: number; kind: Kind; on: boolean; delay: string }) {
  return (
    <g style={{ opacity: on ? 1 : 0, transition: `opacity 700ms ease ${delay}` }}>
      {/* A faint ring around each stop */}
      <circle cx={x} cy={y} r="19" fill="none" stroke={LINE} strokeOpacity="0.14" strokeWidth="1" />
      {kind === 'square' && <rect x={x - 10} y={y - 10} width="20" height="20" rx="4.5" fill={LINE} />}
      {kind === 'circle' && <circle cx={x} cy={y} r="9.5" fill={LINE} />}
      {kind === 'diamond' && (
        <rect
          x={x - 8.5}
          y={y - 8.5}
          width="17"
          height="17"
          rx="2"
          fill="#0A0C0F"
          stroke={LINE}
          strokeWidth="1.7"
          transform={`rotate(45 ${x} ${y})`}
        />
      )}
    </g>
  )
}

function Flow() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Wide screens: the diagram. Type is sized in container units so it scales with the drawing,
          which keeps every word clear of the line at any width. */}
      <div
        ref={wrapRef}
        className="relative mt-24 hidden xl:block"
        style={{ aspectRatio: `${W} / ${H}`, containerType: 'inline-size' }}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="flow-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
              <stop offset="0" stopColor={LINE} stopOpacity="0" />
              <stop offset="0.06" stopColor={LINE} stopOpacity="0.9" />
              <stop offset="0.94" stopColor={LINE} stopOpacity="0.9" />
              <stop offset="1" stopColor={LINE} stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d={PATH}
            pathLength={1}
            fill="none"
            stroke="url(#flow-fade)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="1"
            strokeDashoffset={on ? 0 : 1}
            style={{ transition: 'stroke-dashoffset 3200ms cubic-bezier(0.45,0,0.2,1)' }}
          />

          {/* Two short branches, like side tasks hanging off the main flow */}
          <g
            stroke={LINE}
            strokeOpacity="0.5"
            strokeWidth="1.3"
            fill="none"
            style={{ opacity: on ? 1 : 0, transition: 'opacity 900ms ease 2s' }}
          >
            <line x1="602" y1={ROW1} x2="602" y2="34" />
            <rect x="594" y="18" width="16" height="16" rx="3" fill={LINE} fillOpacity="0.9" stroke="none" />
            <line x1="602" y1={MID} x2="602" y2={MID + 100} />
            <circle cx="602" cy={MID + 110} r="9" fill={LINE} fillOpacity="0.9" stroke="none" />
          </g>

          {positions.map((p, i) => (
            <Node key={i} x={p.x} y={p.y} kind={KINDS[i]} on={on} delay={`${400 + i * 330}ms`} />
          ))}
        </svg>

        {processStages.map((stage, i) => (
          <div
            key={stage.number}
            className="absolute"
            style={{
              left: pct(positions[i].x - 10, W),
              top: pct(positions[i].y + 40, H),
              width: pct(TEXT_W, W),
              opacity: on ? 1 : 0,
              transform: on ? 'none' : 'translateY(10px)',
              transition: `opacity 800ms ease ${700 + i * 330}ms, transform 800ms ease ${700 + i * 330}ms`,
            }}
          >
            <h3 className="font-medium leading-[1.1] tracking-[-0.025em]" style={{ fontSize: '1.95cqw' }}>
              {stage.title}
            </h3>
            <p className="leading-relaxed text-white/60" style={{ fontSize: '1.2cqw', marginTop: '0.7cqw' }}>
              {stage.text}
            </p>
          </div>
        ))}
      </div>

      {/* Smaller screens: the same line, running down the left */}
      <ol className="relative mt-16 border-l border-white/25 xl:hidden">
        {processStages.map((stage, i) => (
          <li key={stage.number} className="relative py-6 pl-9">
            <span
              aria-hidden="true"
              className={`absolute -left-[8px] top-[34px] h-4 w-4 bg-white ${
                KINDS[i] === 'circle'
                  ? 'rounded-full'
                  : KINDS[i] === 'square'
                    ? 'rounded-[4px]'
                    : 'rotate-45 rounded-[2px] border border-white bg-[#0A0C0F]'
              }`}
            />
            <h3 className="text-[24px] font-medium leading-[1.1] tracking-[-0.025em]">{stage.title}</h3>
            <p className="mt-2 max-w-[28rem] text-[15px] leading-relaxed text-white/60">{stage.text}</p>
          </li>
        ))}
      </ol>
    </>
  )
}

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="overflow-hidden bg-[#0A0C0F] font-soft text-white">
      <div className="wrap section-pad">
        {/* Heading on the left, the exploded device on the right */}
        <div data-reveal className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-white/70">{processIntro.eyebrow}</p>
            <h2
              id="process-heading"
              className="mt-6 max-w-[16ch] text-balance text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.05] tracking-[-0.045em]"
            >
              {processIntro.heading}
            </h2>
            <p className="mt-6 max-w-[22rem] text-[15px] leading-relaxed text-white/60">{processIntro.text}</p>
          </div>
          <div className="mx-auto w-full max-w-[460px] lg:justify-self-end">
            <ExplodedStack />
          </div>
        </div>

        <Flow />

        {/* Commitments: six cells in one ruled frame, each with a thin line icon */}
        <div data-reveal className="mt-32">
          <h3 className="max-w-[18ch] text-balance text-[clamp(1.9rem,3.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em]">
            {commitments.eyebrow}
          </h3>

          <ul className="mt-12 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.items.map((item, i) => {
              const Icon = COMMITMENT_ICONS[i % COMMITMENT_ICONS.length]
              return (
                <li key={item} className="flex min-h-[190px] flex-col justify-between bg-[#0A0C0F] p-7 sm:p-8">
                  <Icon size={34} strokeWidth={1.1} aria-hidden="true" className="text-[#7DA3F5]" />
                  <p className="mt-10 max-w-[16rem] text-[18px] font-medium leading-snug tracking-[-0.01em] text-white/90">
                    {item}
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

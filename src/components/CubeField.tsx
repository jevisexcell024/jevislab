// Seven fine-gridded cubes that come together into one large cube, drawn as isometric line art.
// (A 2 x 2 x 2 block seen from a corner shows exactly seven of its eight cubes, so the eighth,
// hidden one is simply left out.)

const AX = 0.866
const AY = 0.5

type Shade = { top: number; left: number; right: number }

/** Lines for one face of a cube, as a grid of `n` by `n` cells. */
function faceLines(origin: [number, number], u: [number, number], v: [number, number], n: number, opacity: number, key: string) {
  const out: JSX.Element[] = []
  for (let i = 0; i <= n; i++) {
    const strong = i === 0 || i === n
    const o = strong ? Math.min(1, opacity + 0.3) : opacity
    const a1: [number, number] = [origin[0] + (u[0] * i) / n, origin[1] + (u[1] * i) / n]
    out.push(<line key={`${key}u${i}`} x1={a1[0]} y1={a1[1]} x2={a1[0] + v[0]} y2={a1[1] + v[1]} strokeOpacity={o} />)
    const b1: [number, number] = [origin[0] + (v[0] * i) / n, origin[1] + (v[1] * i) / n]
    out.push(<line key={`${key}v${i}`} x1={b1[0]} y1={b1[1]} x2={b1[0] + u[0]} y2={b1[1] + u[1]} strokeOpacity={o} />)
  }
  return out
}

/** A cube given the screen position of its top corner and the length of its edges. */
function Cube({ cx, cy, s, n, shade }: { cx: number; cy: number; s: number; n: number; shade: Shade }) {
  const w = AX * s
  const h = AY * s
  return (
    <g stroke="currentColor" strokeWidth="0.7" fill="none">
      {faceLines([cx - w, cy + h], [w, -h], [w, h], n, shade.top, 't')}
      {faceLines([cx - w, cy + h], [w, h], [0, s], n, shade.left, 'l')}
      {faceLines([cx, cy + s], [w, -h], [0, s], n, shade.right, 'r')}
    </g>
  )
}

/** A flat gridded diamond. */
function Floor({ cx, cy, s, n, opacity }: { cx: number; cy: number; s: number; n: number; opacity: number }) {
  const w = AX * s
  const h = AY * s
  return (
    <g stroke="currentColor" strokeWidth="0.7" fill="none">
      {faceLines([cx - w, cy + h], [w, -h], [w, h], n, opacity, 'f')}
    </g>
  )
}

const SHADE: Shade = { top: 0.66, left: 0.4, right: 0.26 }

const S = 96 // edge of one small cube
const Y0 = 38 // top corner of the finished cube
const CX = 240

// Where each cube finally sits in the 2 x 2 x 2 block (column, row, layer), the order they arrive,
// and the direction each one comes in from
const PIECES: { i: number; j: number; k: number; fx: number; fy: number }[] = [
  { i: 1, j: 0, k: 0, fx: 120, fy: 70 },
  { i: 0, j: 1, k: 0, fx: -120, fy: 70 },
  { i: 1, j: 1, k: 0, fx: 0, fy: 130 },
  { i: 0, j: 0, k: 1, fx: 0, fy: -120 },
  { i: 1, j: 0, k: 1, fx: 130, fy: -50 },
  { i: 0, j: 1, k: 1, fx: -130, fy: -50 },
  { i: 1, j: 1, k: 1, fx: 0, fy: -140 },
]

const BIG = S * 2
const OUTLINE = [
  [CX, Y0],
  [CX + AX * BIG, Y0 + AY * BIG],
  [CX + AX * BIG, Y0 + AY * BIG + BIG],
  [CX, Y0 + BIG + BIG],
  [CX - AX * BIG, Y0 + AY * BIG + BIG],
  [CX - AX * BIG, Y0 + AY * BIG],
]
  .map((p) => p.join(','))
  .join(' ')

/**
 * One loop, twenty seconds. The floor draws in, then the cubes glide in one at a time, each
 * locking into place with a soft flare of its lines. When the last one lands the block is
 * complete: its outline lights up and holds, then the cubes leave in the same order and it begins
 * again.
 */
export default function CubeField() {
  return (
    <svg viewBox="0 0 480 480" className="h-auto w-full text-[#101316]" aria-hidden="true">
      <g className="cube-floor">
        {/* Centred under the block's base, and kept inside the frame so its corners aren't cut off */}
        <Floor cx={CX} cy={Y0 + BIG * 1.5 - AY * 236} s={236} n={16} opacity={0.4} />
      </g>

      {PIECES.map((p, n) => (
        <g
          key={n}
          className="cube-assemble"
          style={{ ['--fx' as string]: `${p.fx}px`, ['--fy' as string]: `${p.fy}px`, animationDelay: `${0.8 + n * 1.4}s` }}
        >
          <Cube
            cx={CX + (p.i - p.j) * AX * S}
            cy={Y0 + (p.i + p.j) * AY * S + (1 - p.k) * S}
            s={S}
            n={7}
            shade={SHADE}
          />
        </g>
      ))}

      {/* The finished block's outline, lit once everything is in place */}
      <polygon
        className="cube-outline"
        points={OUTLINE}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}


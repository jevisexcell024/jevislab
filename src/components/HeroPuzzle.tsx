import { greyCells, lilacCells, limeCells, type Cell } from '../content/blocks'

/**
 * Interlocking blocks on a technical grid. Each colour is a set of grid cells; a "gooey" filter
 * (blur, then threshold the alpha) fuses touching cells into one smooth, rounded shape.
 */
const PITCH = 44
const SIZE = 47
const OFFSET_X = 24
const OFFSET_Y = 16
const COLS = 10
const ROWS = 9


function Group({ cells, fill }: { cells: Cell[]; fill: string }) {
  return (
    <g filter="url(#goo)" fill={fill}>
      {cells.map(([c, r]) => (
        <rect
          key={`${c}-${r}`}
          x={OFFSET_X + c * PITCH}
          y={OFFSET_Y + r * PITCH}
          width={SIZE}
          height={SIZE}
          rx="6"
        />
      ))}
    </g>
  )
}

export default function HeroPuzzle() {
  const width = OFFSET_X * 2 + COLS * PITCH
  const height = OFFSET_Y * 2 + ROWS * PITCH

  const dots = []
  for (let c = 0; c <= COLS; c += 1) {
    for (let r = 0; r <= ROWS; r += 1) {
      dots.push(<circle key={`${c}-${r}`} cx={OFFSET_X + c * PITCH} cy={OFFSET_Y + r * PITCH} r="1.4" fill="#C9C9CE" />)
    }
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full max-w-[560px]"
      role="img"
      aria-label="Interlocking blocks in grey, lime and lilac on a grid"
    >
      <defs>
        <filter id="goo" colorInterpolationFilters="sRGB" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
          />
        </filter>
      </defs>

      {/* Technical outline and grid points */}
      <rect
        x={OFFSET_X + PITCH}
        y={OFFSET_Y + PITCH * 0.5}
        width={PITCH * 8}
        height={PITCH * 7.5}
        fill="none"
        stroke="#E4E4E8"
        strokeWidth="1"
      />
      <path
        d={`M${OFFSET_X + PITCH * 4} ${OFFSET_Y + PITCH * 8} L${OFFSET_X + PITCH * 6.5} ${OFFSET_Y + PITCH * 8.5} L${OFFSET_X + PITCH * 9} ${OFFSET_Y + PITCH * 8}`}
        fill="none"
        stroke="#E4E4E8"
      />
      {dots}

      <Group cells={greyCells} fill="#F1F1F3" />
      <Group cells={limeCells} fill="#C6FF33" />
      <Group cells={lilacCells} fill="#B9B6FF" />
    </svg>
  )
}

// An exploded isometric device drawn as line art: lid with screws, display and its flex cable,
// a circuit board with a glowing processor, a battery, and the case. Dashed guides tie the
// layers together, as on an engineering drawing.

const W = 470
const H = 790
const OX = 215
const OY = 500

// Isometric projection: x runs down to the right, y runs down to the left, z runs up
const P = (x: number, y: number, z: number): [number, number] => [OX + 0.866 * (x - y), OY + 0.5 * (x + y) - z]
const poly = (pts: [number, number][]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')

const LINE = 'rgba(169, 196, 250, 0.82)'
const SOFT = 'rgba(169, 196, 250, 0.38)'
const ACCENT = '#7DA3F5'
const BG = '#0A0C0F'

// Footprint of the case, and the height of each layer
const X = 260
const Y = 180
const Z_BASE = 0
const Z_BATT = 108
const Z_PCB = 188
const Z_DISP = 276
const Z_LID = 368

/** A rounded rectangle as a ring of points, with the points where each corner starts and ends. */
function roundRect(x0: number, y0: number, x1: number, y1: number, r: number, seg = 6) {
  const pts: [number, number][] = []
  const marks: number[] = []
  const corners: [number, number, number][] = [
    [x1 - r, y0 + r, -90],
    [x1 - r, y1 - r, 0],
    [x0 + r, y1 - r, 90],
    [x0 + r, y0 + r, 180],
  ]
  for (const [cx, cy, a0] of corners) {
    for (let k = 0; k <= seg; k++) {
      const a = ((a0 + (90 * k) / seg) * Math.PI) / 180
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)])
      if (k === 0 || k === seg) marks.push(pts.length - 1)
    }
  }
  return { pts, marks }
}

/** A solid slab with rounded corners: the walls fill in first, then the top covers whatever is behind. */
function Slab({
  rect,
  r,
  z,
  t,
  stroke = LINE,
  sw = 1.2,
  lip,
}: {
  rect: [number, number, number, number]
  r: number
  z: number
  t: number
  stroke?: string
  sw?: number
  /** Draws a second line below the top edge, like the lip of a moulded case. */
  lip?: number
}) {
  const { pts, marks } = roundRect(rect[0], rect[1], rect[2], rect[3], r)
  const top = pts.map((p) => P(p[0], p[1], z + t))
  const bot = pts.map((p) => P(p[0], p[1], z))
  const n = pts.length
  return (
    <g stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
      <polygon points={poly(bot)} fill={BG} />
      {pts.map((_, k) => (
        <polygon key={k} points={poly([bot[k], bot[(k + 1) % n], top[(k + 1) % n], top[k]])} fill={BG} stroke="none" />
      ))}
      {lip ? (
        <polygon
          points={poly(pts.map((p) => P(p[0], p[1], z + t - lip)))}
          fill="none"
          strokeOpacity="0.55"
        />
      ) : null}
      {marks.map((m) => (
        <line key={m} x1={top[m][0]} y1={top[m][1]} x2={bot[m][0]} y2={bot[m][1]} />
      ))}
      <polygon points={poly(top)} fill={BG} />
    </g>
  )
}

/** A circle lying flat on a surface. */
function Ring({ cx, cy, rad, z, stroke = LINE, fill = 'none', sw = 1.1 }: { cx: number; cy: number; rad: number; z: number; stroke?: string; fill?: string; sw?: number }) {
  const pts: [number, number][] = Array.from({ length: 24 }, (_, k) => {
    const a = (k / 24) * Math.PI * 2
    return P(cx + rad * Math.cos(a), cy + rad * Math.sin(a), z)
  })
  return <polygon points={poly(pts)} fill={fill} stroke={stroke} strokeWidth={sw} />
}

/** Straight lines lying flat on a surface. */
function Flat({ lines, z, stroke = SOFT, sw = 1 }: { lines: [number, number, number, number][]; z: number; stroke?: string; sw?: number }) {
  return (
    <g stroke={stroke} strokeWidth={sw} strokeLinecap="round">
      {lines.map(([x1, y1, x2, y2], k) => {
        const a = P(x1, y1, z)
        const b = P(x2, y2, z)
        return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
      })}
    </g>
  )
}

/** A trace on the circuit board, ending in a small pad. */
function Trace({ path, z }: { path: [number, number][]; z: number }) {
  const pts = path.map(([x, y]) => P(x, y, z))
  const end = path[path.length - 1]
  return (
    <g>
      <polyline points={poly(pts)} fill="none" stroke={SOFT} strokeWidth="1" strokeLinejoin="round" />
      <Ring cx={end[0]} cy={end[1]} rad={2.6} z={z} stroke={LINE} fill={BG} sw={0.9} />
    </g>
  )
}

/** A chip with legs on every side. */
function Chip({ cx, cy, s, z, h = 7, accent = false }: { cx: number; cy: number; s: number; z: number; h?: number; accent?: boolean }) {
  const half = s / 2
  const colour = accent ? ACCENT : LINE
  const n = accent ? 13 : 9
  const ticks: [number, number, number, number][] = []
  for (let k = 0; k < n; k++) {
    const o = -half + (s / (n + 1)) * (k + 1)
    ticks.push([cx + o, cy - half, cx + o, cy - half - 5])
    ticks.push([cx + o, cy + half, cx + o, cy + half + 5])
    ticks.push([cx - half, cy + o, cx - half - 5, cy + o])
    ticks.push([cx + half, cy + o, cx + half + 5, cy + o])
  }
  const top = z + h
  const inner = s * 0.3
  return (
    <g>
      {accent && (
        <polygon
          points={poly([P(cx - half, cy - half, top), P(cx + half, cy - half, top), P(cx + half, cy + half, top), P(cx - half, cy + half, top)])}
          fill={ACCENT}
          fillOpacity="0.7"
          filter="url(#stack-glow)"
        />
      )}
      <Flat lines={ticks} z={z + h * 0.45} stroke={colour} sw={accent ? 1.4 : 1} />
      <Slab rect={[cx - half, cy - half, cx + half, cy + half]} r={2} z={z} t={h} stroke={colour} sw={accent ? 1.8 : 1.1} />
      <polygon
        points={poly([
          P(cx - inner, cy - inner, top),
          P(cx + inner, cy - inner, top),
          P(cx + inner, cy + inner, top),
          P(cx - inner, cy + inner, top),
        ])}
        fill="none"
        stroke={colour}
        strokeWidth="1"
      />
      {/* Pin-1 mark, and a fine ring of die pads */}
      <Ring cx={cx - half + 5} cy={cy - half + 5} rad={1.8} z={top} stroke={colour} sw={0.9} />
      {accent && (
        <polygon
          points={poly([
            P(cx - half + 6, cy - half + 6, top),
            P(cx + half - 6, cy - half + 6, top),
            P(cx + half - 6, cy + half - 6, top),
            P(cx - half + 6, cy + half - 6, top),
          ])}
          fill="none"
          stroke={colour}
          strokeWidth="0.8"
          strokeOpacity="0.7"
        />
      )}
    </g>
  )
}

/** A screw above the lid: slotted head, short threaded shank. */
function Screw({ x, y, z }: { x: number; y: number; z: number }) {
  const [sx, sy] = P(x, y, z)
  return (
    <g stroke={LINE} strokeWidth="1.1" fill={BG} strokeLinecap="round">
      <line x1={sx - 6} y1={sy + 2} x2={sx - 6} y2={sy + 17} />
      <line x1={sx + 6} y1={sy + 2} x2={sx + 6} y2={sy + 17} />
      <path d={`M ${sx - 6} ${sy + 17} Q ${sx} ${sy + 22} ${sx + 6} ${sy + 17}`} fill="none" />
      {[6, 10, 14].map((d) => (
        <line key={d} x1={sx - 6} y1={sy + d} x2={sx + 6} y2={sy + d + 2} strokeOpacity="0.55" />
      ))}
      <ellipse cx={sx} cy={sy} rx="10" ry="5.6" />
      <line x1={sx - 5} y1={sy - 2} x2={sx + 5} y2={sy + 2} />
      <line x1={sx + 5} y1={sy - 2} x2={sx - 5} y2={sy + 2} />
    </g>
  )
}

/** A short post rising from the floor of the case, hollow at the top. */
function Post({ x, y, z, h }: { x: number; y: number; z: number; h: number }) {
  const [bx, by] = P(x, y, z)
  const [tx, ty] = P(x, y, z + h)
  return (
    <g stroke={LINE} strokeWidth="1.1" fill={BG}>
      <line x1={bx - 8} y1={by} x2={tx - 8} y2={ty} />
      <line x1={bx + 8} y1={by} x2={tx + 8} y2={ty} />
      <ellipse cx={bx} cy={by} rx="8" ry="4.6" />
      <rect x={tx - 8} y={ty} width="0" height="0" stroke="none" />
      <ellipse cx={tx} cy={ty} rx="8" ry="4.6" />
      <ellipse cx={tx} cy={ty} rx="3.4" ry="2" />
    </g>
  )
}

export default function ExplodedStack() {
  const tBase = 44
  const wall = 9
  const baseTop = Z_BASE + tBase
  const inner = roundRect(wall, wall, X - wall, Y - wall, 9)
  const innerTop = inner.pts.map((p) => P(p[0], p[1], baseTop))
  const floor = inner.pts.map((p) => P(p[0], p[1], baseTop - 32))

  const pcbTop = Z_PCB + 5
  const lidTop = Z_LID + 20
  const dispTop = Z_DISP + 7

  const ribbon = Array.from({ length: 13 }, (_, k) => k / 12).map((u) => ({ x: 58 + 10 * Math.sin(u * Math.PI * 1.5), y: 156 + u * 72 }))
  const ribbonL = ribbon.map((p) => P(p.x - 17, p.y, dispTop - 2))
  const ribbonR = ribbon.map((p) => P(p.x + 17, p.y, dispTop - 2)).reverse()

  const traces: [number, number][][] = [
    [[143, 62], [125, 62], [112, 49], [112, 34]],
    [[143, 72], [118, 72], [106, 84], [106, 104]],
    [[143, 80], [128, 80], [120, 90], [120, 120], [130, 130]],
    [[155, 43], [155, 28], [170, 18]],
    [[170, 43], [170, 26], [186, 20], [204, 20]],
    [[185, 43], [196, 32], [214, 32]],
    [[197, 60], [214, 60], [222, 70], [222, 92]],
    [[197, 80], [210, 80], [220, 100], [240, 100]],
    [[160, 97], [160, 112], [150, 122]],
    [[180, 97], [180, 118], [190, 128], [208, 128]],
    [[143, 52], [130, 52], [122, 44], [122, 28], [134, 20]],
    [[143, 90], [132, 90], [126, 100], [126, 134], [136, 144]],
    [[157, 97], [157, 106], [165, 114], [165, 128]],
    [[187, 97], [187, 108], [196, 118], [196, 132], [210, 132]],
    [[197, 52], [208, 52], [216, 44], [232, 44]],
    [[197, 70], [228, 70]],
    [[87, 60], [98, 60]],
    [[87, 68], [96, 68], [102, 74], [102, 84]],
    [[53, 52], [40, 52], [34, 60], [34, 72]],
    [[53, 66], [44, 66]],
    [[62, 77], [62, 90], [54, 98], [44, 98]],
    [[78, 77], [78, 92], [86, 100], [100, 100]],
    [[50, 134], [50, 120], [58, 112]],
    [[58, 134], [58, 124]],
    [[66, 134], [66, 118], [74, 110]],
    [[74, 134], [74, 126]],
    [[153, 140], [140, 140], [134, 134]],
    [[187, 140], [200, 140], [206, 148], [222, 148]],
    [[162, 123], [162, 116]],
    [[178, 123], [178, 118]],
  ]

  const usb = roundRect(46, 0, 76, 0, 0)
  void usb
  const capsule = roundRect(47, 3, 75, 11, 4)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden="true">
      <defs>
        <filter id="stack-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <clipPath id="stack-cavity">
          <polygon points={poly(innerTop)} />
        </clipPath>
      </defs>

      {/* Guides: dashed edges of the case, and lines along the ground */}
      <g stroke={SOFT} strokeWidth="1" strokeDasharray="4 6" fill="none">
        {[
          [0, Y],
          [X, Y],
          [X, 0],
        ].map(([gx, gy]) => {
          const a = P(gx, gy, Z_LID)
          const b = P(gx, gy, baseTop)
          return <line key={`${gx}${gy}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
        })}
        <polyline points={poly([P(X, Y, 0), P(X + 44, Y + 44, 0)])} />
        <polyline points={poly([P(0, Y, 0), P(-44, Y + 44, 0)])} />
        <polyline points={poly([P(X, 0, 0), P(X + 44, -44, 0)])} />
      </g>

      {/* Case */}
      <Slab rect={[0, 0, X, Y]} r={16} z={Z_BASE} t={tBase} lip={6} />
      <polygon points={poly(innerTop)} fill={BG} stroke={LINE} strokeWidth="1.1" />
      <g clipPath="url(#stack-cavity)" stroke={LINE} strokeWidth="1.1">
        <polygon points={poly(floor)} fill={BG} />
        {inner.marks.map((m) => (
          <line key={m} x1={innerTop[m][0]} y1={innerTop[m][1]} x2={floor[m][0]} y2={floor[m][1]} />
        ))}
        {[104, 118, 132, 146].map((sy) => (
          <polygon
            key={sy}
            points={poly(roundRect(96, sy - 33, 144, sy - 28, 2.5, 3).pts.map((p) => P(p[0], p[1], baseTop - 32)))}
            fill="none"
            stroke={SOFT}
          />
        ))}
        <Slab rect={[150, wall, 182, wall + 18]} r={1} z={baseTop - 32} t={16} />
        <Slab rect={[200, wall, 224, wall + 12]} r={1} z={baseTop - 32} t={12} />
        <Slab rect={[wall, 70, wall + 16, 96]} r={1} z={baseTop - 32} t={14} />
        <Slab rect={[wall, 110, wall + 12, 130]} r={1} z={baseTop - 32} t={10} />
        <Post x={34} y={Y - 34} z={baseTop - 32} h={26} />
        <Post x={X - 34} y={36} z={baseTop - 32} h={26} />
        <Post x={34} y={36} z={baseTop - 32} h={26} />
        <Post x={X - 34} y={Y - 34} z={baseTop - 32} h={26} />
      </g>
      <Ring cx={20} cy={Y - 20} rad={5} z={baseTop} stroke={SOFT} />
      <Ring cx={X - 20} cy={Y - 20} rad={5} z={baseTop} stroke={SOFT} />

      {/* Battery: label, cell seam and the lead that plugs into the board */}
      <Slab rect={[18, 26, X - 18, Y - 26]} r={10} z={Z_BATT} t={12} lip={3} />
      <polygon
        points={poly(roundRect(48, 52, 168, 112, 4).pts.map((p) => P(p[0], p[1], Z_BATT + 12)))}
        fill="none"
        stroke={SOFT}
        strokeWidth="1"
      />
      <Flat lines={[[58, 64, 130, 64], [58, 74, 150, 74], [58, 84, 110, 84], [58, 100, 90, 100]]} z={Z_BATT + 12} stroke={SOFT} />
      <Flat lines={[[18, 90, X - 18, 90]]} z={Z_BATT + 12} stroke={SOFT} />
      <Flat lines={[[X - 18, 70, X + 6, 70], [X - 18, 78, X + 6, 78]]} z={Z_BATT + 6} stroke={LINE} />
      <Slab rect={[X + 6, 62, X + 22, 86]} r={2} z={Z_BATT + 2} t={8} sw={1} />

      {/* Circuit board */}
      <Slab rect={[10, 14, X - 10, Y - 14]} r={8} z={Z_PCB} t={5} />
      {[
        [22, 26],
        [X - 22, 26],
        [22, Y - 26],
        [X - 22, Y - 26],
      ].map(([hx, hy]) => (
        <Ring key={`${hx}${hy}`} cx={hx} cy={hy} rad={5} z={pcbTop} fill={BG} />
      ))}
      {traces.map((path, k) => (
        <Trace key={k} path={path} z={pcbTop} />
      ))}
      {/* Silkscreen outlines around the main parts */}
      {[
        [134, 34, 206, 106],
        [48, 38, 92, 82],
        [148, 118, 192, 162],
      ].map(([a, b, c, d]) => (
        <polygon
          key={`${a}${b}`}
          points={poly(roundRect(a, b, c, d, 3).pts.map((p) => P(p[0], p[1], pcbTop)))}
          fill="none"
          stroke={SOFT}
          strokeWidth="0.8"
          strokeDasharray="3 3"
        />
      ))}
      {/* Test pads */}
      {[96, 104, 112, 120].map((py) => (
        <Ring key={py} cx={24} cy={py} rad={2} z={pcbTop} stroke={LINE} sw={0.9} />
      ))}
      {/* Small surface-mount parts */}
      {[
        [30, 40],
        [100, 28],
        [112, 108],
        [214, 124],
        [226, 44],
        [128, 146],
        [40, 82],
        [120, 60],
        [208, 100],
        [224, 80],
        [96, 120],
        [190, 20],
        [236, 112],
        [110, 90],
      ].map(([sx, sy]) => (
        <Slab key={`${sx}${sy}`} rect={[sx - 5, sy - 3, sx + 5, sy + 3]} r={1} z={pcbTop} t={3.5} sw={1} />
      ))}
      {/* Crystal and two small ICs */}
      <Slab rect={[96, 140, 116, 152]} r={5} z={pcbTop} t={5} sw={1} />
      <Chip cx={224} cy={146} s={22} z={pcbTop} h={5} />
      <Chip cx={70} cy={60} s={34} z={pcbTop} />
      <Chip cx={170} cy={70} s={54} z={pcbTop} h={9} accent />
      {/* USB socket on the front edge */}
      <Slab rect={[40, 134, 82, 186]} r={5} z={pcbTop} t={14} />
      <polygon
        points={poly(capsule.pts.map((p) => P(p[0], 186, pcbTop + p[1])))}
        fill={BG}
        stroke={LINE}
        strokeWidth="1.1"
      />
      <Chip cx={170} cy={140} s={34} z={pcbTop} />

      {/* Display and its flat cable */}
      <polygon points={poly([...ribbonL, ...ribbonR])} fill={BG} stroke={LINE} strokeWidth="1.1" strokeLinejoin="round" />
      {/* Fold lines across the cable, and contact fingers on its tip */}
      {[3, 6, 9].map((k) => (
        <Flat key={k} lines={[[ribbon[k].x - 17, ribbon[k].y, ribbon[k].x + 17, ribbon[k].y]]} z={dispTop - 2} stroke={SOFT} />
      ))}
      <Flat
        lines={Array.from({ length: 9 }, (_, k): [number, number, number, number] => {
          const fx = ribbon[12].x - 14 + k * 3.5
          return [fx, ribbon[12].y, fx, ribbon[12].y - 8]
        })}
        z={dispTop - 2}
        stroke={LINE}
      />
      <Flat lines={[[41, 228, 75, 228]]} z={dispTop - 2} stroke={LINE} />
      <Slab rect={[22, 24, X - 22, Y - 24]} r={6} z={Z_DISP} t={7} lip={3} />
      <polygon
        points={poly(roundRect(34, 36, X - 34, Y - 36, 3).pts.map((p) => P(p[0], p[1], dispTop)))}
        fill="none"
        stroke={SOFT}
        strokeWidth="1"
      />
      {/* Corner marks on the active area */}
      <Flat
        lines={[
          [34, 36, 46, 36], [34, 36, 34, 48],
          [X - 34, 36, X - 46, 36], [X - 34, 36, X - 34, 48],
          [34, Y - 36, 46, Y - 36], [34, Y - 36, 34, Y - 48],
          [X - 34, Y - 36, X - 46, Y - 36], [X - 34, Y - 36, X - 34, Y - 48],
        ]}
        z={dispTop}
        stroke={LINE}
      />
      <Flat lines={[[60, 24, 200, 24], [60, 30, 200, 30]]} z={dispTop} stroke={SOFT} />

      {/* Lid */}
      <Slab rect={[0, 0, X, Y]} r={16} z={Z_LID} t={20} lip={5} />
      <polygon points={poly(roundRect(9, 9, X - 9, Y - 9, 8).pts.map((p) => P(p[0], p[1], lidTop)))} fill="none" stroke={SOFT} strokeWidth="1" />
      {[
        [20, 20],
        [X - 20, 20],
        [20, Y - 20],
        [X - 20, Y - 20],
      ].map(([hx, hy]) => (
        <g key={`${hx}${hy}`}>
          <Ring cx={hx} cy={hy} rad={9} z={lidTop} stroke={SOFT} />
          <Ring cx={hx} cy={hy} rad={5.5} z={lidTop} fill={BG} />
        </g>
      ))}
      <polygon points={poly(roundRect(112, 30, 236, 112, 8).pts.map((p) => P(p[0], p[1], lidTop)))} fill="none" stroke={LINE} strokeWidth="1.1" />
      <polygon points={poly(roundRect(120, 38, 228, 104, 5).pts.map((p) => P(p[0], p[1], lidTop)))} fill="none" stroke={SOFT} strokeWidth="1" />
      {/* Vent slots and a small mark on the lid */}
      {[42, 54, 66].map((vy) => (
        <polygon
          key={vy}
          points={poly(roundRect(34, vy, 92, vy + 5, 2.5, 3).pts.map((p) => P(p[0], p[1], lidTop)))}
          fill="none"
          stroke={SOFT}
          strokeWidth="1"
        />
      ))}
      <Ring cx={64} cy={128} rad={12} z={lidTop} stroke={SOFT} />
      <Ring cx={64} cy={128} rad={6} z={lidTop} stroke={SOFT} />
      <Flat lines={[[100, 140, 180, 140], [100, 148, 150, 148]]} z={lidTop} stroke={SOFT} />

      {/* Screws waiting above the lid */}
      <Screw x={20} y={20} z={lidTop + 44} />
      <Screw x={X - 20} y={20} z={lidTop + 44} />
      <Screw x={20} y={Y - 20} z={lidTop + 44} />
    </svg>
  )
}

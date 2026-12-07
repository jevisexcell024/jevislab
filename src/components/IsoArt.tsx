// Small solid isometric objects, one per product, standing on a slab with a soft shadow.
// Black, lit from the top left (top face brightest, right face darkest), with blue picked out
// on the part that matters, and enough fine detail to read as a small model rather than an icon.

type V = [number, number]
type P3 = (x: number, y: number, z: number) => V

const OX = 112
const OY = 74

const proj: P3 = (x, y, z) => [OX + 0.866 * (x - y), OY + 0.5 * (x + y) - z]
const poly = (pts: V[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
const path = (pts: V[]) => `M ${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ')} Z`

const EDGE = 'rgba(255, 255, 255, 0.3)' // thin light edges on the black
const DETAIL = 'rgba(255, 255, 255, 0.55)' // fine marks drawn on a surface
const GUIDE = 'rgba(16, 19, 22, 0.3)' // dashed guides on the background
const ACCENT = '#5C8FF2'
const GLASS = 'rgba(255, 255, 255, 0.08)'
const GLOW = 'rgba(92, 143, 242, 0.35)'

// Solid colours (not see-through) so each object hides whatever is behind it
const SHADE = {
  plain: { top: '#3A4047', left: '#24282D', right: '#121417' },
  accent: { top: '#26406F', left: '#1B2F54', right: '#101D36' },
} as const

/** A solid box with its three visible faces shaded. `accent` makes it blue-black with a blue edge. */
function Box({ x, y, z, w, d, h, accent = false }: { x: number; y: number; z: number; w: number; d: number; h: number; accent?: boolean }) {
  const stroke = accent ? ACCENT : EDGE
  const shade = accent ? SHADE.accent : SHADE.plain
  const top = [proj(x, y, z + h), proj(x + w, y, z + h), proj(x + w, y + d, z + h), proj(x, y + d, z + h)]
  const left = [proj(x, y + d, z), proj(x + w, y + d, z), proj(x + w, y + d, z + h), proj(x, y + d, z + h)]
  const right = [proj(x + w, y, z), proj(x + w, y + d, z), proj(x + w, y + d, z + h), proj(x + w, y, z + h)]
  return (
    <g stroke={stroke} strokeWidth="0.9" strokeLinejoin="round">
      <polygon points={poly(left)} fill={shade.left} />
      <polygon points={poly(right)} fill={shade.right} />
      <polygon points={poly(top)} fill={shade.top} />
    </g>
  )
}

/** A flat line on a horizontal surface. */
function Line({ a, b, z, color = DETAIL, w = 1 }: { a: [number, number]; b: [number, number]; z: number; color?: string; w?: number }) {
  const p = proj(a[0], a[1], z)
  const q = proj(b[0], b[1], z)
  return <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={color} strokeWidth={w} strokeLinecap="round" />
}

/** A flat rectangle lying on a horizontal surface (a recess, a label, a mark). */
function Flat({ x, y, w, d, z, fill = '#0B0D10', stroke = EDGE, sw = 0.8 }: { x: number; y: number; w: number; d: number; z: number; fill?: string; stroke?: string; sw?: number }) {
  return <polygon points={poly([proj(x, y, z), proj(x + w, y, z), proj(x + w, y + d, z), proj(x, y + d, z)])} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
}

/** A circle lying on a horizontal surface. */
function Disc({ cx, cy, r, z, fill = 'none', stroke = ACCENT, sw = 1.2 }: { cx: number; cy: number; r: number; z: number; fill?: string; stroke?: string; sw?: number }) {
  const pts: V[] = Array.from({ length: 24 }, (_, k) => proj(cx + r * Math.cos((k / 24) * Math.PI * 2), cy + r * Math.sin((k / 24) * Math.PI * 2), z))
  return <polygon points={poly(pts)} fill={fill} stroke={stroke} strokeWidth={sw} />
}

/** A window or panel marked on a vertical face. `face` is the left (y) or right (x) wall. */
function Pane({ face, a, b, z0, z1, color = DETAIL, fill = GLASS }: { face: { side: 'left' | 'right'; at: number }; a: number; b: number; z0: number; z1: number; color?: string; fill?: string }) {
  const pts: V[] =
    face.side === 'left'
      ? [proj(a, face.at, z0), proj(b, face.at, z0), proj(b, face.at, z1), proj(a, face.at, z1)]
      : [proj(face.at, a, z0), proj(face.at, b, z0), proj(face.at, b, z1), proj(face.at, a, z1)]
  return <polygon points={poly(pts)} fill={fill} stroke={color} strokeWidth="0.9" strokeLinejoin="round" />
}

/** The slab every object stands on: a soft shadow, faint guides running off its corners, and the slab. */
function Slab() {
  return (
    <g>
      <g stroke={GUIDE} strokeWidth="1" strokeDasharray="3 4">
        <line x1={proj(-4, 94, 0)[0]} y1={proj(-4, 94, 0)[1]} x2={proj(-26, 116, 0)[0]} y2={proj(-26, 116, 0)[1]} />
        <line x1={proj(124, 94, 0)[0]} y1={proj(124, 94, 0)[1]} x2={proj(146, 116, 0)[0]} y2={proj(146, 116, 0)[1]} />
        <line x1={proj(124, -4, 0)[0]} y1={proj(124, -4, 0)[1]} x2={proj(146, -26, 0)[0]} y2={proj(146, -26, 0)[1]} />
      </g>
      <polygon
        points={poly([proj(10, 8, 0), proj(138, 8, 0), proj(138, 104, 0), proj(10, 104, 0)])}
        fill="rgba(16, 19, 22, 0.38)"
        filter="url(#iso-blur)"
      />
      <Box x={0} y={0} z={0} w={120} d={90} h={9} />
      {/* A recessed border along the top edge of the slab */}
      <polygon
        points={poly([proj(5, 5, 9), proj(115, 5, 9), proj(115, 85, 9), proj(5, 85, 9)])}
        fill="none"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="0.8"
      />
    </g>
  )
}

function Art({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="26 16 192 164" className="h-full w-full" aria-hidden="true">
      <defs>
        <filter id="iso-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      {children}
    </svg>
  )
}

/** Oriole: a tablet with its screen, a checklist, a small bar chart and a timer; a stylus beside it. */
function Exam() {
  return (
    <Art>
      <Slab />
      {/* Stylus */}
      <Box x={108} y={14} z={9} w={4} d={52} h={3} />
      <Box x={108} y={66} z={9} w={4} d={5} h={3} accent />
      <Line a={[110, 20]} b={[110, 60]} z={12.2} color="rgba(255,255,255,0.35)" w={0.8} />

      {/* Tablet body, bezel and screen */}
      <Box x={16} y={12} z={9} w={88} d={66} h={6} />
      <Flat x={21} y={17} w={78} d={56} z={15} fill="#0B0D10" />
      <circle cx={proj(18.5, 45, 15)[0]} cy={proj(18.5, 45, 15)[1]} r="1.1" fill={DETAIL} />

      {/* Screen header: three dots and a title line */}
      {[0, 1, 2].map((d) => (
        <Disc key={d} cx={27 + d * 5} cy={23} r={1.4} z={15.4} stroke="none" fill={d === 0 ? ACCENT : DETAIL} />
      ))}
      <Line a={[46, 23]} b={[78, 23]} z={15.4} w={1.4} />
      <Line a={[24, 29]} b={[96, 29]} z={15.4} color="rgba(255,255,255,0.2)" w={0.8} />

      {/* Checklist */}
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <Box x={26} y={34 + r * 10} z={15} w={6} d={6} h={1.6} accent={r < 2} />
          {r < 2 && (
            <>
              <Line a={[27.2, 37]} b={[28.6, 38.6 + r * 10]} z={17} color="#fff" w={0.9} />
            </>
          )}
          <Line a={[38, 36.8 + r * 10]} b={[38 + 30 - r * 5, 36.8 + r * 10]} z={15.5} />
        </g>
      ))}

      {/* Bar chart */}
      {[3, 6, 4, 9].map((h, i) => (
        <Box key={i} x={74} y={36 + i * 8} z={15} w={5} d={5} h={h} accent={i === 3} />
      ))}

      {/* Timer: dial with ticks and hands */}
      <Disc cx={84} cy={22} r={0} z={15.4} stroke="none" />
      <Disc cx={86} cy={60} r={9} z={15.4} stroke={ACCENT} sw={1.5} />
      {Array.from({ length: 12 }, (_, k) => {
        const a = (k / 12) * Math.PI * 2
        return <Line key={k} a={[86 + 7 * Math.cos(a), 60 + 7 * Math.sin(a)]} b={[86 + 9 * Math.cos(a), 60 + 9 * Math.sin(a)]} z={15.4} color={ACCENT} w={0.8} />
      })}
      <Line a={[86, 60]} b={[86, 54]} z={15.6} color="#fff" w={1.1} />
      <Line a={[86, 60]} b={[91, 62.5]} z={15.6} color={ACCENT} w={1.3} />
    </Art>
  )
}

/** School attendance: a building with rows of windows, an entrance with steps, a parapet, chimney and flag. */
function School() {
  return (
    <Art>
      <Slab />
      {/* Hedges behind and beside */}
      <Box x={90} y={20} z={9} w={6} d={40} h={5} />
      <Box x={22} y={20} z={9} w={5} d={34} h={5} />

      <Box x={30} y={20} z={9} w={52} d={50} h={62} />
      {/* Floor lines across both walls */}
      {[1, 2, 3].map((r) => (
        <g key={r}>
          <Pane face={{ side: 'left', at: 70 }} a={30} b={82} z0={9 + r * 14 + 2} z1={9 + r * 14 + 2.4} color="rgba(255,255,255,0.14)" fill="none" />
          <Pane face={{ side: 'right', at: 82 }} a={20} b={70} z0={9 + r * 14 + 2} z1={9 + r * 14 + 2.4} color="rgba(255,255,255,0.14)" fill="none" />
        </g>
      ))}
      {[1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <g key={`${r}${c}`}>
            <Pane
              face={{ side: 'left', at: 70 }}
              a={36 + c * 14}
              b={44 + c * 14}
              z0={9 + r * 14 + 4}
              z1={9 + r * 14 + 12}
              color={r === 2 && c === 1 ? ACCENT : DETAIL}
              fill={r === 2 && c === 1 ? GLOW : GLASS}
            />
            <Pane face={{ side: 'right', at: 82 }} a={26 + c * 14} b={34 + c * 14} z0={9 + r * 14 + 4} z1={9 + r * 14 + 12} />
          </g>
        )),
      )}
      {/* Ground floor: two windows and the door */}
      <Pane face={{ side: 'left', at: 70 }} a={34} b={42} z0={14} z1={26} />
      <Pane face={{ side: 'left', at: 70 }} a={66} b={76} z0={14} z1={26} />
      <Pane face={{ side: 'left', at: 70 }} a={50} b={60} z0={9} z1={27} color={ACCENT} fill={GLOW} />
      <Pane face={{ side: 'left', at: 70 }} a={54.6} b={55.4} z0={9} z1={27} color={ACCENT} fill="none" />
      <Pane face={{ side: 'right', at: 82 }} a={26} b={36} z0={14} z1={26} />
      <Pane face={{ side: 'right', at: 82 }} a={54} b={64} z0={14} z1={26} />

      {/* Roof, parapet, chimney and flag */}
      <Box x={26} y={16} z={71} w={60} d={58} h={4} accent />
      <Box x={38} y={28} z={75} w={36} d={34} h={5} />
      <Box x={64} y={32} z={80} w={6} d={6} h={9} />
      <line x1={proj(46, 38, 80)[0]} y1={proj(46, 38, 80)[1]} x2={proj(46, 38, 104)[0]} y2={proj(46, 38, 104)[1]} stroke={EDGE} strokeWidth="1.2" />
      <polygon points={poly([proj(46, 38, 104), proj(46, 38, 97), proj(46, 46, 100.5)])} fill={ACCENT} />

      {/* Entrance steps and planters in front */}
      <Box x={46} y={70} z={9} w={18} d={10} h={2} />
      <Box x={48} y={70} z={9} w={14} d={6} h={4} />
      <Box x={32} y={72} z={9} w={9} d={7} h={5} />
      <Box x={69} y={72} z={9} w={9} d={7} h={5} />
    </Art>
  )
}

/** Orangutan: a chain of links, an end cap, and a QR tile. */
function Chain() {
  const ring = (cx: number, cy: number, rx: number, ry: number, z: number): V[] =>
    Array.from({ length: 36 }, (_, k) => {
      const a = (k / 36) * Math.PI * 2
      // a rounded rectangle: pushes the circle out towards a stadium shape
      const c = Math.cos(a)
      const s = Math.sin(a)
      const px = cx + rx * Math.sign(c) * Math.pow(Math.abs(c), 0.6)
      const py = cy + ry * Math.sign(s) * Math.pow(Math.abs(s), 0.6)
      return proj(px, py, z)
    })
  // A QR-like pattern: a few cells left out
  const qr = [
    [1, 1, 1, 0, 1, 1],
    [1, 0, 1, 1, 0, 1],
    [1, 1, 1, 0, 0, 1],
    [0, 0, 1, 1, 1, 0],
    [1, 0, 0, 1, 0, 1],
    [1, 1, 0, 1, 1, 1],
  ]
  return (
    <Art>
      <Slab />
      {/* End caps with bolts */}
      <Box x={6} y={36} z={9} w={8} d={18} h={9} />
      <Disc cx={10} cy={45} r={2} z={18} stroke={DETAIL} sw={0.9} />
      <Box x={106} y={36} z={9} w={8} d={18} h={9} accent />
      <Disc cx={110} cy={45} r={2} z={18} stroke={ACCENT} sw={0.9} />

      {/* Three links, the middle one blue; each is a thick band, a darker copy beneath giving it depth */}
      {[
        { cx: 28, rx: 20, tones: SHADE.plain, edge: EDGE },
        { cx: 60, rx: 22, tones: SHADE.accent, edge: ACCENT },
        { cx: 92, rx: 20, tones: SHADE.plain, edge: EDGE },
      ].map(({ cx, rx, tones, edge }) => (
        <g key={cx} stroke={edge} strokeWidth="0.9" strokeLinejoin="round">
          <polygon points={poly(ring(cx, 45, rx, 13, 5))} fill={tones.right} />
          <path d={`${path(ring(cx, 45, rx, 13, 11))} ${path(ring(cx, 45, rx - 8, 6, 11))}`} fill={tones.top} fillRule="evenodd" />
        </g>
      ))}

      {/* QR tile, front right */}
      <Box x={78} y={62} z={9} w={32} d={24} h={3} />
      {qr.map((row, r) =>
        row.map((on, c) =>
          on ? <Box key={`${r}${c}`} x={80 + c * 4.6} y={63.4 + r * 3.4} z={12} w={3.6} d={2.8} h={1.2} accent={(r < 2 && c < 3) || (r > 3 && c > 2)} /> : null,
        ),
      )}
      {/* A short link tag lying at the front left */}
      <Box x={14} y={66} z={9} w={36} d={10} h={3} />
      <Line a={[18, 71]} b={[44, 71]} z={12.2} w={1.2} />
    </Art>
  )
}

/** Secure content: a padlock on a plate, with rivets, a keyhole and its key beside it. */
function Lock() {
  const shackle: V[] = Array.from({ length: 21 }, (_, k) => {
    const a = Math.PI * (k / 20)
    return proj(60 - 14 * Math.cos(a), 35, 44 + 20 * Math.sin(a))
  })
  const face = (x: number, z: number) => proj(x, 48, z)
  const key = ring2(86, 66)
  function ring2(cx: number, cy: number): V[] {
    return Array.from({ length: 24 }, (_, k) => proj(cx + 6 * Math.cos((k / 24) * Math.PI * 2), cy + 6 * Math.sin((k / 24) * Math.PI * 2), 12))
  }
  return (
    <Art>
      <Slab />
      {/* Base plate with corner screws */}
      <Box x={22} y={12} z={9} w={76} d={46} h={3} />
      {[[28, 18], [92, 18], [28, 52], [92, 52]].map(([sx, sy]) => (
        <Disc key={`${sx}${sy}`} cx={sx} cy={sy} r={1.8} z={12.2} stroke={DETAIL} sw={0.8} />
      ))}

      {/* The shackle is a rounded bar: a darker line underneath with a lit one along its top */}
      <polyline points={poly(shackle)} fill="none" stroke="#0A0C0F" strokeWidth="7.4" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={poly(shackle)} fill="none" stroke="#3A4047" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={poly(shackle)} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(-1 -1.4)" />
      <Box x={43} y={31} z={44} w={6} d={7} h={3} />
      <Box x={71} y={31} z={44} w={6} d={7} h={3} />

      <Box x={36} y={22} z={12} w={48} d={26} h={32} />
      {/* A raised face plate with rivets, and the keyhole */}
      <Pane face={{ side: 'left', at: 48 }} a={40} b={80} z0={16} z1={50} color="rgba(255,255,255,0.3)" fill="rgba(255,255,255,0.05)" />
      {[[41, 49], [79, 49], [41, 17], [79, 17]].map(([rx, rz]) => (
        <circle key={`${rx}${rz}`} cx={face(rx, rz)[0]} cy={face(rx, rz)[1]} r="1.3" fill={DETAIL} />
      ))}
      <circle cx={face(60, 36)[0]} cy={face(60, 36)[1]} r="4.2" fill={SHADE.accent.top} stroke={ACCENT} strokeWidth="1.3" />
      <line x1={face(60, 36)[0]} y1={face(60, 36)[1] + 4.2} x2={face(60, 28)[0]} y2={face(60, 28)[1]} stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round" />
      <Pane face={{ side: 'right', at: 84 }} a={26} b={44} z0={22} z1={44} color="rgba(255,255,255,0.18)" fill="none" />

      {/* The key, lying in front: a ring head, a long shaft, two teeth */}
      <path d={`${path(key)}`} fill={SHADE.plain.top} stroke={ACCENT} strokeWidth="1.1" />
      <Disc cx={86} cy={66} r={2.6} z={12} stroke={EDGE} sw={0.8} />
      <Box x={92} y={64.4} z={9} w={22} d={3.2} h={3} accent />
      <Box x={106} y={67.6} z={9} w={3} d={4} h={3} accent />
      <Box x={111} y={67.6} z={9} w={3} d={3} h={3} accent />
    </Art>
  )
}

/** Marketplaces: a shop with a striped awning, sign, door and window display, crates and a lamp. */
function Shop() {
  return (
    <Art>
      <Slab />
      {/* Lamp post, behind and to the left */}
      <Box x={6} y={56} z={9} w={3} d={3} h={44} />
      <Box x={3} y={53} z={53} w={9} d={9} h={4} accent />

      <Box x={20} y={16} z={9} w={74} d={50} h={36} />
      {/* Window display with a shelf and a few items */}
      <Pane face={{ side: 'left', at: 66 }} a={60} b={88} z0={16} z1={36} />
      <Pane face={{ side: 'left', at: 66 }} a={60} b={88} z0={25} z1={26} color="rgba(255,255,255,0.4)" fill="none" />
      {[64, 72, 80].map((px) => (
        <Pane key={px} face={{ side: 'left', at: 66 }} a={px} b={px + 5} z0={26} z1={31} color={ACCENT} fill={GLOW} />
      ))}
      {/* The door */}
      <Pane face={{ side: 'left', at: 66 }} a={30} b={48} z0={9} z1={32} color={ACCENT} fill={GLOW} />
      <Pane face={{ side: 'left', at: 66 }} a={33} b={45} z0={20} z1={30} color={DETAIL} fill={GLASS} />
      <circle cx={proj(44, 66, 19)[0]} cy={proj(44, 66, 19)[1]} r="1.2" fill="#fff" />

      {/* Awning, with stripes along its top and a fringe along its edge */}
      <Box x={14} y={10} z={45} w={86} d={62} h={5} accent />
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <Line key={s} a={[14 + s * 14.4 + 7, 10]} b={[14 + s * 14.4 + 7, 72]} z={50} color="rgba(255,255,255,0.45)" w={2.6} />
      ))}
      {[0, 1, 2, 3, 4].map((s) => (
        <Pane key={s} face={{ side: 'left', at: 72 }} a={14 + s * 17} b={22 + s * 17} z0={45} z1={50} color={ACCENT} fill={GLOW} />
      ))}

      {/* Sign standing on the awning */}
      <Box x={32} y={26} z={50} w={46} d={5} h={11} />
      <Pane face={{ side: 'left', at: 31 }} a={36} b={74} z0={54} z1={58} color={ACCENT} fill={GLOW} />
      <Line a={[40, 31]} b={[70, 31]} z={59} color="rgba(255,255,255,0.4)" w={0.8} />

      {/* Crates at the front right, planter at the front left */}
      <Box x={98} y={56} z={9} w={14} d={14} h={12} />
      <Box x={100} y={58} z={21} w={10} d={10} h={8} accent />
      <Box x={100} y={38} z={9} w={10} d={10} h={8} />
      <Box x={22} y={70} z={9} w={14} d={8} h={5} />
    </Art>
  )
}

export const PRODUCT_ART = [Exam, School, Chain, Lock, Shop]

/** A line drawn on a vertical wall: points are (along the wall, height). */
function Mark({ side, at, pts, color = DETAIL, w = 1 }: { side: 'left' | 'right'; at: number; pts: [number, number][]; color?: string; w?: number }) {
  const p = pts.map(([a, z]) => (side === 'left' ? proj(a, at, z) : proj(at, a, z)))
  return <polyline points={poly(p)} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
}

/** Engineering: a laptop with code on its screen, a keyboard, a mouse and a coffee mug. */
function Engineer() {
  return (
    <Art>
      <Slab />
      {/* Base and keyboard */}
      <Box x={22} y={34} z={9} w={74} d={46} h={4} />
      {[0, 1, 2, 3].map((r) => (
        <Line key={r} a={[28, 42 + r * 8]} b={[90, 42 + r * 8]} z={13.2} color="rgba(255,255,255,0.22)" w={1.6} />
      ))}
      <Flat x={50} y={72} w={18} d={5} z={13.2} fill="#0B0D10" />
      {/* Screen standing at the back */}
      <Box x={22} y={30} z={13} w={74} d={4} h={52} />
      <Pane face={{ side: 'left', at: 34 }} a={27} b={91} z0={18} z1={61} color="rgba(255,255,255,0.3)" fill="#0B0D10" />
      {/* Code, as lines of different lengths, and a bracket pair */}
      {[
        [32, 70, 56],
        [38, 66, 52],
        [38, 58, 48],
        [32, 76, 44],
        [38, 62, 40],
        [32, 54, 36],
      ].map(([a, b, z], i) => (
        <Mark key={i} side="left" at={34} pts={[[a, z], [b, z]]} color={i === 1 || i === 4 ? ACCENT : 'rgba(255,255,255,0.5)'} w={1.5} />
      ))}
      <Mark side="left" at={34} pts={[[80, 54], [84, 50], [80, 46]]} color={ACCENT} w={1.4} />
      <Mark side="left" at={34} pts={[[86, 46], [82, 50]]} color="rgba(255,255,255,0.0)" w={1} />
      {/* A mouse and a mug */}
      <Box x={102} y={50} z={9} w={9} d={13} h={4} accent />
      <Box x={8} y={58} z={9} w={11} d={11} h={13} />
      <Flat x={9.5} y={59.5} w={8} d={8} z={22} fill="#0B0D10" />
      <Box x={19} y={61} z={13} w={4} d={5} h={6} />
    </Art>
  )
}

/** Design: three artboards stacked in the air, a pen and a row of swatches. */
function Designer() {
  return (
    <Art>
      <Slab />
      {/* Guides from the lower frame up through the others */}
      {[[18, 62], [78, 62], [78, 14]].map(([gx, gy]) => (
        <line key={`${gx}${gy}`} x1={proj(gx, gy, 12)[0]} y1={proj(gx, gy, 12)[1]} x2={proj(gx, gy, 52)[0]} y2={proj(gx, gy, 52)[1]} stroke={GUIDE} strokeDasharray="3 3" />
      ))}
      <Box x={14} y={12} z={12} w={64} d={50} h={2.5} />
      <Flat x={20} y={18} w={52} d={38} z={14.5} fill="#0B0D10" />
      <Box x={24} y={22} z={26} w={64} d={50} h={2.5} accent />
      <Flat x={30} y={28} w={52} d={38} z={28.5} fill="#0B0D10" stroke={ACCENT} />
      <Box x={34} y={32} z={40} w={64} d={50} h={2.5} />
      {/* The top frame: header, image block, two lines of text, a button */}
      <Flat x={40} y={38} w={52} d={38} z={42.5} fill="#0B0D10" />
      <Line a={[44, 42]} b={[64, 42]} z={43} w={1.6} />
      <Flat x={44} y={47} w={22} d={16} z={43} fill={GLOW} stroke={ACCENT} />
      <Line a={[70, 48]} b={[88, 48]} z={43} />
      <Line a={[70, 53]} b={[84, 53]} z={43} color="rgba(255,255,255,0.3)" />
      <Flat x={70} y={60} w={14} d={5} z={43} fill={ACCENT} stroke="none" />
      {/* A pen lying in front, and three swatches */}
      <Box x={10} y={74} z={9} w={42} d={4} h={4} />
      <Box x={52} y={74} z={9} w={7} d={4} h={4} accent />
      <Box x={8} y={74} z={9} w={3} d={4} h={4} />
      {[0, 1, 2].map((s) => (
        <Box key={s} x={72 + s * 12} y={72} z={9} w={9} d={9} h={3} accent={s === 1} />
      ))}
    </Art>
  )
}

/** Testing: a cube with checks on it, a magnifying glass, and a row of status lights. */
function Tester() {
  return (
    <Art>
      <Slab />
      {/* Status lights along the back */}
      {[0, 1, 2, 3].map((s) => (
        <Box key={s} x={14 + s * 12} y={10} z={9} w={7} d={7} h={4} accent={s < 3} />
      ))}
      {/* The thing under test, with a check on each face */}
      <Box x={36} y={22} z={9} w={46} d={42} h={34} />
      <Pane face={{ side: 'left', at: 64 }} a={42} b={76} z0={15} z1={38} color="rgba(255,255,255,0.3)" fill="rgba(255,255,255,0.05)" />
      <Mark side="left" at={64} pts={[[50, 28], [57, 21], [69, 36]]} color={ACCENT} w={2.6} />
      <Pane face={{ side: 'right', at: 82 }} a={26} b={58} z0={15} z1={38} color="rgba(255,255,255,0.3)" fill="rgba(255,255,255,0.05)" />
      <Mark side="right" at={82} pts={[[34, 28], [41, 21], [53, 36]]} color="rgba(255,255,255,0.65)" w={2.2} />
      <Box x={42} y={28} z={43} w={34} d={30} h={4} accent />
      <Flat x={46} y={32} w={26} d={22} z={47} fill="#0B0D10" stroke={ACCENT} />
      {/* A magnifying glass lying on the slab */}
      <Disc cx={94} cy={66} r={11} z={10} fill="rgba(92,143,242,0.25)" stroke={ACCENT} sw={2.4} />
      <Disc cx={94} cy={66} r={7} z={10.2} stroke="rgba(255,255,255,0.4)" sw={0.8} />
      <Line a={[101, 73]} b={[111, 83]} z={10} color="#0B0D10" w={5.6} />
      <Line a={[101, 73]} b={[111, 83]} z={10.2} color="#3A4047" w={3.6} />
    </Art>
  )
}

export const ROLE_ART = [Engineer, Designer, Tester]

const BLACK = '#101316'
const PURPLE = '#59616A'
const LIME = '#C2C8CE'
const MIST = '#B3BBC2'
const OAT = '#DDE1E5'
const WHITE = '#E9ECEF'

interface LeafProps {
  x: number
  y: number
  rx?: number
  ry?: number
  rot: number
  fill: string
}

function Leaf({ x, y, rx = 46, ry = 17, rot, fill }: LeafProps) {
  return (
    <ellipse
      cx={x}
      cy={y}
      rx={rx}
      ry={ry}
      fill={fill}
      stroke={BLACK}
      strokeWidth="3"
      transform={`rotate(${rot} ${x} ${y})`}
    />
  )
}

/** Flat illustration: a small group gathered around a laptop, surrounded by plants. */
export default function AboutScene() {
  const keyRows = [312, 334, 356]
  return (
    <svg
      viewBox="0 0 1200 440"
      preserveAspectRatio="xMidYMax slice"
      className="block h-auto w-full"
      role="img"
      aria-label="Illustration of a small team gathered around a laptop, surrounded by plants"
    >
      {/* Plants, left */}
      <g strokeLinecap="round" fill="none">
        <path d="M70 440C80 320 140 230 250 150" stroke={LIME} strokeWidth="9" />
        <path d="M170 440C190 360 230 300 330 240" stroke={PURPLE} strokeWidth="9" />
      </g>
      <Leaf x={120} y={310} rot={-55} fill={LIME} />
      <Leaf x={170} y={236} rot={-35} fill={PURPLE} />
      <Leaf x={236} y={170} rot={-20} fill={MIST} />
      <Leaf x={230} y={336} rot={-30} fill={LIME} rx={40} ry={15} />
      <Leaf x={290} y={268} rot={-15} fill={OAT} rx={38} ry={14} />
      <path
        d="M40 150l14 30 32 4-24 22 7 32-29-16-29 16 7-32-24-22 32-4z"
        fill={LIME}
        stroke={BLACK}
        strokeWidth="3"
        strokeLinejoin="round"
        transform="translate(160 -90) scale(0.9)"
      />

      {/* Plants, right */}
      <g strokeLinecap="round" fill="none">
        <path d="M1130 440C1120 330 1060 240 960 170" stroke={LIME} strokeWidth="9" />
        <path d="M1020 440C1010 360 970 300 900 250" stroke={MIST} strokeWidth="9" />
      </g>
      <Leaf x={1090} y={320} rot={55} fill={PURPLE} />
      <Leaf x={1040} y={246} rot={40} fill={LIME} />
      <Leaf x={980} y={186} rot={25} fill={OAT} />
      <path
        d="M1050 90c-30-40-84-6-60 40 14 28 60 52 60 52s46-24 60-52c24-46-30-80-60-40z"
        fill={LIME}
        stroke={BLACK}
        strokeWidth="3"
        strokeLinejoin="round"
        transform="translate(-20 -10)"
      />
      <circle cx="1130" cy="150" r="14" fill={PURPLE} stroke={BLACK} strokeWidth="3" />
      <circle cx="1166" cy="230" r="11" fill={LIME} stroke={BLACK} strokeWidth="3" />

      {/* Laptop screen */}
      <rect x="370" y="40" width="460" height="260" rx="16" fill={PURPLE} stroke={BLACK} strokeWidth="4" />
      <rect x="390" y="60" width="420" height="220" rx="8" fill={OAT} stroke={BLACK} strokeWidth="3" />
      <path d="M390 200c60-60 120-10 180-50s120-40 240-10v140H390z" fill={MIST} />
      <path d="M430 120c30-40 80-10 70 30s-70 50-90 10z" fill={PURPLE} stroke={BLACK} strokeWidth="3" />
      <path
        d="M470 235c40-40 90 20 140-20s80-20 120-60"
        fill="none"
        stroke={LIME}
        strokeWidth="14"
        strokeLinecap="round"
      />
      <ellipse cx="610" cy="150" rx="74" ry="40" fill={WHITE} stroke={BLACK} strokeWidth="5" />
      <circle cx="610" cy="150" r="24" fill={BLACK} />
      <circle cx="618" cy="142" r="8" fill={OAT} />
      <path d="M690 100l30-30 10 40z" fill={PURPLE} stroke={BLACK} strokeWidth="3" strokeLinejoin="round" />

      {/* Laptop base and keys */}
      <path d="M320 300h560l60 90H260z" fill={MIST} stroke={BLACK} strokeWidth="4" strokeLinejoin="round" />
      {keyRows.map((y, row) => (
        <g key={y}>
          {Array.from({ length: 11 - row * 0 }, (_, i) => (
            <rect
              key={i}
              x={338 + i * 48 - row * 8}
              y={y}
              width="34"
              height="14"
              rx="3"
              fill={BLACK}
            />
          ))}
        </g>
      ))}

      {/* People, seen from behind */}
      {/* 1: purple cap, lime top */}
      <path d="M96 440c4-60 40-96 96-96s92 36 96 96z" fill={LIME} stroke={BLACK} strokeWidth="4" />
      <circle cx="192" cy="332" r="46" fill="#2B1B17" stroke={BLACK} strokeWidth="4" />
      <path d="M146 326c0-34 28-52 52-52s52 18 48 52z" fill={PURPLE} stroke={BLACK} strokeWidth="4" />
      <ellipse cx="248" cy="326" rx="30" ry="9" fill={PURPLE} stroke={BLACK} strokeWidth="4" />

      {/* 2: grey hair, mist top */}
      <path d="M270 440c4-52 36-84 82-84s78 32 82 84z" fill={MIST} stroke={BLACK} strokeWidth="4" />
      <circle cx="352" cy="352" r="40" fill="#8B939A" stroke={BLACK} strokeWidth="4" />

      {/* 3: cap, black top (centre, in front of the laptop) */}
      <path d="M520 440c4-56 42-90 92-90s88 34 92 90z" fill={BLACK} stroke={BLACK} strokeWidth="4" />
      <circle cx="612" cy="360" r="42" fill="#C98E6B" stroke={BLACK} strokeWidth="4" />
      <path d="M572 358c0-30 24-46 44-46s44 16 40 46z" fill={LIME} stroke={BLACK} strokeWidth="4" />

      {/* 4: long hair, purple top */}
      <path d="M770 440c4-56 42-90 92-90s88 34 92 90z" fill={PURPLE} stroke={BLACK} strokeWidth="4" />
      <path d="M820 356c-8-50 20-82 54-82s60 32 50 82l10 70h-120z" fill={MIST} stroke={BLACK} strokeWidth="4" />

      {/* 5: white hair, lime top */}
      <path d="M950 440c4-56 38-88 86-88s82 32 86 88z" fill={LIME} stroke={BLACK} strokeWidth="4" />
      <circle cx="1034" cy="352" r="42" fill={WHITE} stroke={BLACK} strokeWidth="4" />
      <circle cx="1070" cy="360" r="9" fill="#E2B08F" stroke={BLACK} strokeWidth="3" />
    </svg>
  )
}

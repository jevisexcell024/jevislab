import type { PortraitVariant } from '../content/team'

/** Flat illustrated portraits, used until real photos are supplied via the `image` field. */
export default function TeamPortrait({ variant }: { variant: PortraitVariant }) {
  return (
    <svg
      viewBox="0 0 200 240"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {variant === 'engineer' && (
        <>
          <rect width="200" height="240" fill="#C9CED3" />
          <path d="M86 140h28v40q-14 10-28 0z" fill="#C58C69" />
          <path d="M6 240c0-46 42-70 94-70s94 24 94 70z" fill="#8E979F" />
          {[
            [40, 214],
            [62, 196],
            [88, 220],
            [118, 200],
            [144, 222],
            [162, 204],
            [28, 232],
            [104, 186],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#C9CED3" />
          ))}
          <circle cx="67" cy="106" r="6" fill="#D49A76" />
          <circle cx="133" cy="106" r="6" fill="#D49A76" />
          <ellipse cx="100" cy="102" rx="33" ry="39" fill="#D49A76" />
          <path
            d="M67 104c0 46 66 46 66 0-4 20-16 30-33 30s-29-10-33-30z"
            fill="#4A2F22"
          />
          {[
            [74, 72],
            [90, 60],
            [110, 60],
            [127, 72],
            [67, 90],
            [133, 90],
            [100, 66],
          ].map(([x, y]) => (
            <circle key={`h${x}-${y}`} cx={x} cy={y} r="15" fill="#4A2F22" />
          ))}
          <circle cx="86" cy="104" r="11" fill="none" stroke="#101316" strokeWidth="3" />
          <circle cx="114" cy="104" r="11" fill="none" stroke="#101316" strokeWidth="3" />
          <path d="M97 103h6" stroke="#101316" strokeWidth="3" />
          <path d="M92 124q8 6 16 0" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {variant === 'designer' && (
        <>
          <rect width="200" height="240" fill="#BCC3C9" />
          <path d="M62 100C56 36 144 36 138 100l10 104c-24 12-72 12-96 0z" fill="#2B1B17" />
          <path d="M87 140h26v40q-13 9-26 0z" fill="#B97A57" />
          <path d="M6 240c0-46 42-70 94-70s94 24 94 70z" fill="#E9ECEF" />
          <path d="M82 172l18 34 18-34z" fill="#B97A57" />
          <path d="M82 172l-14 68M118 172l14 68" stroke="#CFC9BF" strokeWidth="3" fill="none" />
          <ellipse cx="100" cy="100" rx="31" ry="37" fill="#C88B66" />
          <path d="M68 96C70 56 130 52 132 96c-12-18-40-26-64 0z" fill="#2B1B17" />
          <path d="M92 120q8 6 16 0" fill="none" stroke="#7A3F2C" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {variant === 'tester' && (
        <>
          <rect width="200" height="240" fill="#B9C0C6" />
          <path d="M86 140h28v40q-14 10-28 0z" fill="#E2B08F" />
          <path d="M6 240c0-46 42-70 94-70s94 24 94 70z" fill="#101316" />
          <circle cx="68" cy="104" r="6" fill="#EDBF9F" />
          <circle cx="132" cy="104" r="6" fill="#EDBF9F" />
          <ellipse cx="100" cy="100" rx="32" ry="38" fill="#EDBF9F" />
          <path d="M67 96C64 52 136 52 133 96c-8-18-22-26-33-26S75 78 67 96z" fill="#2A2320" />
          <path d="M92 122q8 6 16 0" fill="none" stroke="#A8624A" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}

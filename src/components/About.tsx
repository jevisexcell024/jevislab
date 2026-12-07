import type { ReactNode } from 'react'
import { about } from '../content/about'

// Thin line drawings, one per area of work (same order as about.tags)
const icons: ReactNode[] = [
  // Software: layers
  <>
    <path d="M40 14 L68 28 L40 42 L12 28 Z" />
    <path d="M12 40 L40 54 L68 40" />
    <path d="M12 52 L40 66 L68 52" />
  </>,
  // Design: three circles
  <>
    <circle cx="40" cy="26" r="16" />
    <circle cx="26" cy="52" r="16" />
    <circle cx="54" cy="52" r="16" />
  </>,
  // AI: connected nodes
  <>
    <path d="M14 54 L32 30 L52 44 L66 22 M52 44 L62 64" />
    <circle cx="14" cy="54" r="6" />
    <circle cx="32" cy="30" r="6" />
    <circle cx="52" cy="44" r="6" />
    <circle cx="66" cy="22" r="6" />
    <circle cx="62" cy="64" r="6" />
  </>,
  // Testing: wireframe cube
  <>
    <path d="M40 12 L66 27 L66 53 L40 68 L14 53 L14 27 Z" />
    <path d="M14 27 L40 42 L66 27 M40 42 L40 68" />
  </>,
  // Support: concentric rings
  <>
    <circle cx="40" cy="40" r="28" />
    <circle cx="40" cy="40" r="17" />
    <circle cx="40" cy="40" r="5" />
  </>,
]

export default function About() {
  const [lead, ...rest] = about.text.split('. ')

  return (
    <section id="about" aria-labelledby="about-heading" className="about-bg overflow-hidden text-black">
      <div className="wrap section-pad">
        <h2 id="about-heading" className="sr-only">
          {about.heading}
        </h2>

        {/* Statement on the left, supporting line on the right */}
        <div data-reveal className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <p className="max-w-[40rem] font-display text-[clamp(2.4rem,5vw,4.4rem)] font-normal leading-[1.05] tracking-[-0.04em]">
            {lead}.
          </p>

          <div className="lg:pt-3">
            <p className="max-w-[22rem] text-[15px] leading-snug">{rest.join('. ')}</p>
          </div>
        </div>

        {/* Areas of work: numbered columns split by hairlines */}
        <ul
          data-reveal
          aria-label="Areas of work"
          className="mt-24 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-5"
        >
          {about.tags.map((tag, index) => (
            <li key={tag} className="group border-l border-black/25 pb-4 pl-6 pr-4">
              <svg
                viewBox="0 0 80 80"
                aria-hidden="true"
                className="h-[88px] w-[88px] fill-none stroke-[#3E444A] transition-colors duration-300 group-hover:stroke-black"
                strokeWidth="3.4"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                {icons[index]}
              </svg>

              <p className="mt-14 text-[22px] font-normal tracking-[-0.02em]">{tag}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

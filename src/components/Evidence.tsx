import { evidence } from '../content/evidence'
import CubeField from './CubeField'

/** A callout: the words, and a thin line with a dot that reaches in towards the cube. */
function Callout({ text, side }: { text: string; side: 'left' | 'right' }) {
  const isLeft = side === 'left'
  return (
    <li className={`relative lg:max-w-[15rem] ${isLeft ? 'lg:ml-auto lg:text-right' : 'lg:mr-auto'}`}>
      <p className="text-[19px] font-medium leading-snug tracking-[-0.015em] text-black">{text}</p>
      <span
        aria-hidden="true"
        className={`absolute top-1/2 hidden h-px w-[108px] bg-gradient-to-r lg:block ${
          isLeft ? 'left-full ml-5 from-black/40 to-black/0' : 'right-full mr-5 from-black/0 to-black/40'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-1/2 hidden h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-[#7DA3F5] lg:block ${
          isLeft ? 'left-full ml-5' : 'right-full mr-5'
        }`}
      />
    </li>
  )
}

export default function Evidence() {
  const [first, second, third] = evidence.items

  return (
    <section
      aria-labelledby="evidence-heading"
      className="relative overflow-hidden bg-white font-soft text-black"
    >
      {/* A soft pool of blue light behind the cube */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(79,130,238,0.22), rgba(79,130,238,0.07) 55%, transparent)' }}
      />

      <div className="wrap section-pad relative">
        <div data-reveal className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
          <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-black">{evidence.eyebrow}</p>
          <h2
            id="evidence-heading"
            className="mt-6 text-balance text-[clamp(2.6rem,5.4vw,4.75rem)] font-medium leading-[1] tracking-[-0.05em]"
          >
            {evidence.heading}
          </h2>
          <p className="mt-7 max-w-[30rem] text-[17px] leading-relaxed text-ink">{evidence.text}</p>
        </div>

        {/* The cube in the middle, with a callout either side */}
        <div className="mt-6 grid items-center gap-8 lg:mt-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)_minmax(0,1fr)] lg:gap-0">
          <ul className="order-2 grid gap-8 lg:order-1 lg:h-full lg:content-between lg:py-[18%]" data-reveal>
            <Callout text={first} side="left" />
            <Callout text={third} side="left" />
          </ul>

          <div data-reveal className="order-1 mx-auto w-full max-w-[560px] lg:order-2">
            <CubeField />
          </div>

          <ul className="order-3 grid gap-8 lg:content-center" data-reveal>
            <Callout text={second} side="right" />
          </ul>
        </div>
      </div>
    </section>
  )
}


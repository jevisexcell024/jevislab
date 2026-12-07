import { hero } from '../content/hero'
import HeroCube from './HeroCube'

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-studio relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden text-black"
    >
      {/* Floor: a few perspective lines running to the horizon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="0.15"
        vectorEffect="non-scaling-stroke"
      >
        {[56, 61, 68, 78, 90].map((y) => (
          <line key={y} x1="0" x2="100" y1={y} y2={y} vectorEffect="non-scaling-stroke" />
        ))}
        {[-60, -30, -10, 8, 29, 50, 71, 92, 110, 130, 160].map((x) => (
          <line key={x} x1="50" y1="52.4" x2={x} y2="100" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>

      <div className="wrap pointer-events-none flex flex-wrap items-center justify-between gap-x-12 gap-y-12 pb-24 pt-36">
        <div className="pointer-events-auto basis-[min(100%,620px)]">
          <h1
            id="hero-heading"
            className="animate-rise text-balance font-sans text-[clamp(2.4rem,5.2vw,4.75rem)] font-medium leading-[1.05] tracking-[-0.035em] motion-reduce:animate-none"
          >
            {hero.headline.map((line) => (
              <span key={line} className="block">
                {line}{' '}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[30rem] animate-rise text-lg leading-snug text-ink [animation-delay:120ms] motion-reduce:animate-none">
            {hero.subtext}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={hero.cta.href}
              className="inline-flex min-h-[52px] animate-rise items-center bg-black px-6 text-sm font-medium text-white transition-colors duration-150 [animation-delay:240ms] hover:bg-stone focus-visible:outline-black motion-reduce:animate-none"
            >
              {hero.cta.label}
            </a>
            <a
              href={hero.secondary.href}
              className="inline-flex min-h-[52px] animate-rise items-center border border-black/25 bg-white/60 px-6 text-sm font-semibold text-black transition-colors duration-150 [animation-delay:320ms] hover:bg-black hover:text-white focus-visible:outline-black motion-reduce:animate-none"
            >
              {hero.secondary.label}
            </a>
          </div>
        </div>

        <div className="pointer-events-auto basis-[min(100%,420px)] grow-[0.6]">
          <HeroCube />
        </div>
      </div>
    </section>
  )
}

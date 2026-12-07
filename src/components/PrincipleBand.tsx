import { principles } from '../content/principles'

export default function PrincipleBand() {
  return (
    <section aria-label="Principles" className="bg-white text-black">
      <div className="wrap section-pad">
        <ul className="flex flex-wrap gap-x-8 gap-y-10">
          {principles.map((line) => {
            const [first, ...rest] = line.split(' ')
            return (
              <li key={line} className="basis-[min(100%,220px)] grow border-t border-black/40 pt-5">
                <p className="text-balance font-display text-[clamp(1.0625rem,1.65vw,1.3125rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
                  <span className="font-normal text-stone">{first}</span> {rest.join(' ')}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

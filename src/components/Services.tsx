import { useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { services, servicesIntro } from '../content/services'

export default function Services() {
  const [open, setOpen] = useState(0)

  return (
    // overflow-clip, not hidden: hidden would break the sticky heading
    <section id="services" aria-labelledby="services-heading" className="overflow-clip bg-white text-black">
      <div className="wrap section-pad">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-20">
          {/* Heading stays in view while the list is read */}
          <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-soft text-[14px] font-semibold uppercase tracking-[0.14em]">
              {servicesIntro.eyebrow}
            </p>
            <h2
              id="services-heading"
              className="mt-6 text-balance font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-normal leading-[1.05] tracking-[-0.04em]"
            >
              {servicesIntro.heading}
            </h2>
            <p className="mt-6 max-w-[22rem] text-[15px] leading-snug text-ink">{servicesIntro.text}</p>
          </div>

          {/* Accordion: one service open at a time */}
          <ul data-reveal aria-label="Services" className="border-b border-black/25">
            {services.map(({ title, icon: Icon, items }, index) => {
              const isOpen = index === open
              return (
                <li key={title} className="relative border-t border-black/25">
                  {/* Blue rule that draws down the left edge of the open row */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 w-[2px] origin-top bg-[#4F82EE] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                      isOpen ? 'h-full scale-y-100' : 'h-full scale-y-0'
                    }`}
                  />
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`service-${index}`}
                      onClick={() => setOpen(isOpen ? -1 : index)}
                      className="group flex w-full items-center gap-6 py-8 pl-5 text-left focus-visible:outline-black"
                    >
                      <Icon
                        size={34}
                        strokeWidth={1.1}
                        aria-hidden="true"
                        className={`shrink-0 transition-all duration-500 ${
                          isOpen ? 'text-[#4F82EE]' : 'text-black/45 group-hover:text-black'
                        }`}
                      />
                      <span
                        className={`flex-1 font-display text-[clamp(1.3rem,2.15vw,1.85rem)] font-normal leading-[1.05] tracking-[-0.035em] transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:translate-x-2 ${
                          isOpen ? 'translate-x-2 text-black' : 'text-black/55 group-hover:text-black'
                        }`}
                      >
                        {title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                          isOpen
                            ? 'rotate-45 border-black bg-black text-white'
                            : 'border-black/25 group-hover:border-black group-hover:bg-black group-hover:text-white'
                        }`}
                      >
                        <Plus size={18} strokeWidth={1.6} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`service-${index}`}
                    role="region"
                    aria-label={title}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-10 pl-[78px]">
                        <ul className="grid gap-x-8 gap-y-3 text-[15px] leading-snug sm:grid-cols-2">
                          {items.map((item) => (
                            <li key={item} className="border-l border-black/25 pl-4">
                              {item}
                            </li>
                          ))}
                        </ul>
                        <a
                          href="#contact"
                          tabIndex={isOpen ? undefined : -1}
                          className="group mt-7 inline-flex items-center gap-4 rounded-full border border-black/25 bg-white/60 py-1.5 pl-5 pr-1.5 text-[15px] transition-colors duration-200 hover:bg-white focus-visible:outline-black"
                        >
                          Discuss this
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white transition-transform duration-200 group-hover:translate-x-0.5">
                            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

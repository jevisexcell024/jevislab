import { ArrowUpRight } from 'lucide-react'
import { featuredProduct, products, productsIntro, type ProductStatus } from '../content/products'
import { PRODUCT_ART } from './IsoArt'
import StatusTag from './StatusTag'

interface Item {
  name: string
  status: ProductStatus
  description: string
  features?: string[]
  cta?: { label: string; href: string }
}

// Oriole first, then the rest in the order written in content/products.ts
const items: Item[] = [featuredProduct, ...products]

export default function Products() {
  return (
    <section id="products" aria-labelledby="products-heading" className="about-bg overflow-hidden font-soft text-black">
      <div className="wrap section-pad">
        <div data-reveal className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[0.14em]">{productsIntro.eyebrow}</p>
            <h2
              id="products-heading"
              className="mt-6 max-w-[16ch] text-balance text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[1.04] tracking-[-0.045em]"
            >
              {productsIntro.heading}
            </h2>
          </div>
          <p className="max-w-[22rem] self-end text-[15px] leading-relaxed">{productsIntro.statusNote}</p>
        </div>

        {/* Columns split by hairlines, straight on the section background, each with a small isometric drawing */}
        <ul
          data-reveal
          aria-label="Products and projects"
          className="mt-16 grid border-y border-black/25 sm:grid-cols-2 lg:grid-cols-5"
        >
          {items.map((item, i) => {
            const Art = PRODUCT_ART[i % PRODUCT_ART.length]
            const { cta } = item
            return (
              <li
                key={item.name}
                className="flex flex-col border-black/25 p-7 sm:p-8 [&:not(:first-child)]:border-t sm:[&:nth-child(even)]:border-l sm:[&:nth-child(2)]:border-t-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0"
              >
                <div className="h-[170px] w-full">
                  <Art />
                </div>

                <h3 className="mt-6 text-balance text-[22px] font-normal leading-[1.15] tracking-[-0.025em]">{item.name}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-black/65">{item.description}</p>

                {cta && (
                  <a
                    href={cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex w-fit items-center gap-3 rounded-full border border-black/25 bg-white py-1.5 pl-5 pr-1.5 text-[14px] font-medium focus-visible:outline-black"
                  >
                    {cta.label}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">
                      <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </a>
                )}

                {/* The status sits at the foot of every column, so the columns line up */}
                <div className="mt-auto pt-7">
                  <StatusTag status={item.status} />
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}



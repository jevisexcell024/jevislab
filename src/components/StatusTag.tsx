import type { ProductStatus } from '../content/products'

// A small dot says it at a glance: blue and filled for live work, hollow for ideas, black for client work
const dots: Record<ProductStatus, (onDark: boolean) => string> = {
  'In development': () => 'bg-[#4F82EE]',
  Concept: (onDark) => (onDark ? 'border border-white/70' : 'border border-black/60'),
  'Client work': (onDark) => (onDark ? 'bg-white' : 'bg-black'),
}

export default function StatusTag({ status, onDark = false }: { status: ProductStatus; onDark?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] ${
        onDark ? 'border-white/25 text-white/90' : 'border-black/25 text-black'
      }`}
    >
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dots[status](onDark)}`} />
      {status}
    </span>
  )
}

import type { ReactNode } from 'react'

type Variant = 'lime' | 'outline'

interface ButtonProps {
  href: string
  variant?: Variant
  external?: boolean
  children: ReactNode
}

const base =
  'inline-flex min-h-[48px] items-center justify-center gap-2 border-2 px-6 py-2 text-base font-semibold leading-tight transition-colors duration-150'

const variants: Record<Variant, string> = {
  lime: 'border-lime bg-lime text-black hover:border-white hover:bg-white',
  outline: 'border-white bg-transparent text-white hover:bg-white hover:text-black',
}

export default function Button({ href, variant = 'lime', external = false, children }: ButtonProps) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a href={href} className={`${base} ${variants[variant]}`} {...externalProps}>
      {children}
    </a>
  )
}

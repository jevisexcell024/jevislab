import type { ReactNode } from 'react'

type Tone = 'purple' | 'lime' | 'black'

const tones: Record<Tone, string> = {
  purple: 'text-purple',
  lime: 'text-lime',
  black: 'text-black',
}

interface EyebrowProps {
  tone?: Tone
  children: ReactNode
}

export default function Eyebrow({ tone = 'purple', children }: EyebrowProps) {
  return (
    <p className={`font-mono text-[13px] font-medium uppercase tracking-[0.12em] ${tones[tone]}`}>
      {children}
    </p>
  )
}

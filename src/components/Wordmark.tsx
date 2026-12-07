interface WordmarkProps {
  /** 'light' is for black backgrounds, 'dark' for light ones, 'ocean' for the deep-blue hero. */
  tone?: 'light' | 'dark' | 'ocean'
}

const tones = {
  light: ['text-white', 'text-lime'],
  dark: ['text-black', 'text-purple'],
  ocean: ['text-white', 'text-sun'],
}

export default function Wordmark({ tone = 'light' }: WordmarkProps) {
  const [base, accent] = tones[tone]
  return (
    <span className={`font-display text-[28px] font-extrabold leading-none tracking-[-0.02em] ${base}`}>
      Jevis<span className={accent}>Lab</span>
    </span>
  )
}

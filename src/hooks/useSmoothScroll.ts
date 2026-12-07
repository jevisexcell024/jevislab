import { useEffect } from 'react'
import Lenis from 'lenis'

/**
 * Inertial, eased page scrolling (wheel, trackpad, keyboard) plus eased jumps for in-page
 * anchor links. Skipped for visitors who prefer reduced motion, who keep native scrolling.
 */
export default function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      // Lower lerp means a longer, softer glide
      lerp: 0.045,
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.4,
      syncTouch: false,
    })

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    // Eased scrolling for #section links
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href') ?? ''
      const target = hash === '#' ? 0 : document.querySelector<HTMLElement>(hash)
      if (target === null) return
      event.preventDefault()
      lenis.scrollTo(target, { duration: 2.2, easing: (t) => 1 - Math.pow(1 - t, 5) })
      if (hash !== '#') history.pushState(null, '', hash)
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])
}

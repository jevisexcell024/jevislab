import { useEffect } from 'react'

/**
 * Page-wide depth effects:
 *  - [data-reveal] elements swing up into place as they scroll into view
 *  - [data-tilt] elements lean towards the pointer in 3D with a moving highlight
 *    (the attribute value is the maximum angle in degrees)
 * Both are skipped for visitors who prefer reduced motion.
 */
export default function useDepth() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    root.classList.add('depth')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
          // Safety net: if the browser stalled the transition, snap to the finished state
          window.setTimeout(() => entry.target.classList.add('is-done'), 1800)
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))

    // Tilt follows a mouse or pen only; touch scrolling is left alone
    let current: HTMLElement | null = null
    const reset = () => {
      current?.classList.remove('is-tilting')
      current?.style.removeProperty('--rx')
      current?.style.removeProperty('--ry')
      current = null
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const el = (event.target as Element).closest<HTMLElement>('[data-tilt]')
      if (el !== current) reset()
      if (!el) return
      current = el
      const box = el.getBoundingClientRect()
      const px = (event.clientX - box.left) / box.width
      const py = (event.clientY - box.top) / box.height
      const max = Number(el.dataset.tilt) || 8
      el.style.setProperty('--rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`)
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
      el.classList.add('is-tilting')
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)

    return () => {
      observer.disconnect()
      document.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', reset)
      reset()
      root.classList.remove('depth')
    }
  }, [])
}

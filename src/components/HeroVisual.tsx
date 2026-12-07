import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import HeroPuzzle from './HeroPuzzle'

// Three.js is large, so it is only downloaded after the page itself has loaded
const HeroScene = lazy(() => import('./HeroScene'))

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/** If the 3D scene fails for any reason, keep the flat illustration. */
class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const [webgl, setWebgl] = useState(false)
  const [animate, setAnimate] = useState(true)
  const [active, setActive] = useState(true)

  useEffect(() => {
    setAnimate(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    setWebgl(hasWebGL())
  }, [])

  // Stop rendering frames when the scene is scrolled out of view
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const fallback = (
    <div className="flex h-full items-center justify-center p-6 lg:justify-end lg:pr-[12%]">
      <HeroPuzzle />
    </div>
  )

  return (
    <div
      ref={ref}
      className="h-full w-full"
      role="img"
      aria-label="Three-dimensional interlocking blocks in grey, lime and lilac"
    >
      {webgl ? (
        <SceneBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <HeroScene active={active} animate={animate} />
          </Suspense>
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  )
}

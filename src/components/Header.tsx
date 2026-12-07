import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { contactLink, navLinks } from '../content/site'
import Wordmark from './Wordmark'

interface Item {
  label: string
  href: string
  id: string
}

const items: Item[] = navLinks.map((link) => ({ label: link.label, href: link.href, id: link.href.slice(1) }))

// The logo is "home" on wide screens; the phone menu lists it explicitly
const menuItems: Item[] = [{ label: 'Home', href: '#', id: 'top' }, ...items]

const NEAR_TOP = 200

export default function Header() {
  const listRef = useRef<HTMLUListElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const progressRef = useRef<HTMLDivElement>(null)

  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('top')
  const [hovered, setHovered] = useState<number | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [pill, setPill] = useState({ left: 0, width: 0, show: false })

  // Transparent with dark text over the light hero; a dark glass pill once scrolled or when the phone menu is open
  const solid = scrolled || menuOpen
  const ink = 'text-black'
  const activeIndex = items.findIndex((item) => item.id === activeId)
  const target = hovered ?? (activeIndex >= 0 ? activeIndex : null)

  // Compact bar, scroll progress and the "Home" state, all driven by one scroll listener
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const y = window.scrollY
      setScrolled(y > 24)
      if (y < NEAR_TOP) setActiveId('top')
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // Scroll-spy: which section is in the middle of the screen
  useEffect(() => {
    const ids = items.map((item) => item.id)
    const inView = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) inView.add(entry.target.id)
          else inView.delete(entry.target.id)
        })
        const current = ids.find((id) => inView.has(id))
        if (current) setActiveId(current)
        else if (window.scrollY >= NEAR_TOP) setActiveId('')
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Slide the highlight pill under the hovered (or current) link
  useLayoutEffect(() => {
    const place = () => {
      const el = target === null ? null : itemRefs.current[target]
      if (!el) setPill((p) => ({ ...p, show: false }))
      else setPill({ left: el.offsetLeft, width: el.offsetWidth, show: true })
    }
    place()
    window.addEventListener('resize', place)
    document.fonts?.ready.then(place)
    return () => window.removeEventListener('resize', place)
  }, [target, scrolled])

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <div
        className={`pointer-events-auto relative w-full animate-drop border transition-[max-width,background-color,border-color] duration-500 ease-out motion-reduce:animate-none ${
          'rounded-none'
        } ${
          solid ? 'border-black/20 bg-white/85 backdrop-blur-md' : 'border-transparent bg-transparent'
        } ${scrolled ? 'max-w-[900px]' : 'max-w-[1136px]'}`}
      >
        <div className="flex items-center justify-between gap-3 py-2 pl-5 pr-2">
          {/* Logo */}
          <a href="#" aria-label="JevisLab, back to top" className="inline-flex min-h-[44px] items-center">
            <Wordmark tone="dark" />
          </a>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul ref={listRef} className="relative flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 rounded-pill transition-[left,width,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
                  'bg-black'
                } ${pill.show ? 'opacity-100' : 'opacity-0'}`}
                style={{ left: pill.left, width: pill.width }}
              />
              {items.map((item, index) => (
                <li
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[index] = el
                  }}
                  className="relative animate-rise motion-reduce:animate-none"
                  style={{ animationDelay: `${450 + index * 90}ms` }}
                  onMouseEnter={() => setHovered(index)}
                >
                  <a
                    href={item.href}
                    aria-current={item.id === activeId ? 'page' : undefined}
                    onFocus={() => setHovered(index)}
                    onBlur={() => setHovered(null)}
                    className={`relative z-10 inline-flex min-h-[44px] items-center px-4 text-[15px] font-medium transition-colors duration-200 ${
                      pill.show && target === index ? 'text-white' : ink
                    }`}
                  >
                    {item.label}
                  </a>
                  {item.id === activeId && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 animate-pop rounded-full bg-black motion-reduce:animate-none"
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={contactLink.href}
              className="inline-flex min-h-[44px] items-center border border-black px-5 text-[15px] font-medium text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-black"
            >
              {contactLink.label}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-black text-black focus-visible:outline-black md:hidden"
            >
              {menuOpen ? (
                <X size={18} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu size={18} strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu: links rise in one after another */}
        {menuOpen && (
          <ul id="mobile-menu" className="flex flex-col gap-1 px-3 pb-3 md:hidden">
            {menuItems.map((item, index) => (
              <li
                key={item.id}
                className="animate-rise motion-reduce:animate-none"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={item.id === activeId ? 'page' : undefined}
                  className={`flex min-h-[48px] items-center justify-between px-5 text-sm font-medium transition-colors duration-150 hover:bg-black hover:text-white focus-visible:outline-black ${
                    item.id === activeId ? 'bg-black text-white' : 'text-black'
                  }`}
                >
                  {item.label}
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Scroll progress */}
        <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-px overflow-hidden">
          <div
            ref={progressRef}
            className="h-full origin-left bg-black"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </header>
  )
}

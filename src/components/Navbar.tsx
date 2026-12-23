import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { EVENT_INFO } from '../data/eventData'

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Pricing', href: '#tracks' },
  { label: 'Judging', href: '#judging' },
  { label: 'Prizes', href: '#prizes' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const

type NavHref = (typeof NAV_LINKS)[number]['href']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeHref, setActiveHref] = useState<NavHref | null>(null)
  const clickedHrefRef = useRef<{ href: NavHref; until: number } | null>(null)

  useEffect(() => {
    const sectionOrder: NavHref[] = ['#prizes', '#tracks', '#judging', '#schedule', '#faq', '#contact']

    const updateActive = () => {
      const now = Date.now()
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48

      if (nearBottom) {
        setActiveHref('#contact')
        return
      }

      const firstSection = document.getElementById('prizes')
      if (firstSection) {
        const firstRect = firstSection.getBoundingClientRect()
        // Still inside the Earth globe hero
        if (firstRect.top > window.innerHeight * 0.55) {
          setActiveHref('#top')
          return
        }
      }

      // Trigger line sits comfortably below the fixed navbar
      const triggerY = Math.min(220, window.innerHeight * 0.3)

      let best: { href: NavHref; top: number } | null = null
      for (const href of sectionOrder) {
        const el = document.getElementById(href.slice(1))
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY) {
          if (!best || rect.top >= best.top - 4) {
            best = { href, top: rect.top }
          }
        }
      }

      // Handle side-by-side #schedule and #faq on desktop: honor recent click while in that band
      if (
        clickedHrefRef.current &&
        now < clickedHrefRef.current.until &&
        (clickedHrefRef.current.href === '#schedule' || clickedHrefRef.current.href === '#faq') &&
        best &&
        (best.href === '#schedule' || best.href === '#faq')
      ) {
        setActiveHref(clickedHrefRef.current.href)
        return
      }

      if (best) {
        setActiveHref(best.href)
      } else {
        setActiveHref('#prizes')
      }
    }

    let rafId = 0
    const onScroll = () => {
      window.cancelAnimationFrame(rafId)
      rafId = window.requestAnimationFrame(updateActive)
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: NavHref) => {
    setOpen(false)
    setActiveHref(href)
    clickedHrefRef.current = { href, until: Date.now() + 2500 }

    if (href === '#top') {
      e.preventDefault()
      window.history.replaceState(null, '', '#top')
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      return
    }

    if (href === '#contact') {
      e.preventDefault()
      window.history.replaceState(null, '', '#contact')
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      })
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-black/55 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          onClick={() => setActiveHref('#top')}
          className="flex items-center gap-2.5 text-white"
        >
          <img
            src={`${import.meta.env.BASE_URL}devspark-logo.png`}
            alt="DevSpark logo"
            className="h-8 w-auto object-contain"
          />
          <span className="font-display text-sm font-bold tracking-tight sm:text-base">
            DevSpark &rsquo;27
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative py-1 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                  isActive
                    ? 'font-semibold text-white'
                    : 'font-medium text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-white transition-all duration-200 ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={EVENT_INFO.registerUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden min-h-[40px] items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:inline-flex"
          >
            Register
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-black/60 text-zinc-200 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="border-t border-white/10 bg-black/95 px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-white/5 ${
                    isActive
                      ? 'font-semibold text-white'
                      : 'font-medium text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
            <a
              href={EVENT_INFO.registerUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black"
            >
              Register Now
            </a>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  )
}

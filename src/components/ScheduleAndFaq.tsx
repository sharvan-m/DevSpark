import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { SCHEDULE, FAQS } from '../data/eventData'
import Reveal from './Reveal'

const DAY_TABS = [
  { id: 'day1', label: "Day 01 · DevSpark'27" },
  { id: 'day2', label: "Day 02 · PitchSpark'27" },
] as const

export default function ScheduleAndFaq() {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1')
  const [openFaq, setOpenFaq] = useState<number>(0)
  const [litCount, setLitCount] = useState<number>(0)

  const timelineRef = useRef<HTMLOListElement | null>(null)
  const lineRef = useRef<HTMLSpanElement | null>(null)
  const tipRef = useRef<HTMLSpanElement | null>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])

  const items = activeDay === 'day1' ? SCHEDULE.day1 : SCHEDULE.day2

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let targetFill = 0
    let currentFill = 0
    let railHeight = 1
    let offsets: number[] = []
    let rafId = 0

    const measure = () => {
      const ol = timelineRef.current
      if (!ol) return
      railHeight = Math.max(ol.offsetHeight - 16, 1)
      offsets = itemRefs.current
        .slice(0, items.length)
        .map((li) => (li ? li.offsetTop + 8 : 0))
    }

    const computeTarget = () => {
      const ol = timelineRef.current
      if (!ol) return
      if (offsets.length !== items.length) measure()

      const rect = ol.getBoundingClientRect()
      const maxTravel = Math.max(rect.height - 16, 1)
      const nearPageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      const triggerY = window.innerHeight * 0.64
      const raw = nearPageBottom ? maxTravel : triggerY - (rect.top + 8)
      targetFill = Math.max(0, Math.min(maxTravel, raw))
    }

    const updateDom = () => {
      if (prefersReducedMotion) {
        currentFill = targetFill
      } else {
        currentFill += (targetFill - currentFill) * 0.22
        if (Math.abs(targetFill - currentFill) < 0.25) {
          currentFill = targetFill
        }
      }

      const scaleY = Math.max(0, Math.min(1, currentFill / Math.max(railHeight, 1)))

      if (lineRef.current) {
        lineRef.current.style.transform = `scaleY(${scaleY})`
      }
      if (tipRef.current) {
        tipRef.current.style.transform = `translate3d(0, ${currentFill}px, 0)`
        tipRef.current.style.opacity = currentFill > 4 ? '1' : '0'
      }

      let count = 0
      for (let i = 0; i < offsets.length; i++) {
        if (currentFill + 8 >= offsets[i]) count = i + 1
      }
      setLitCount((prev) => (prev !== count ? count : prev))

      rafId = window.requestAnimationFrame(updateDom)
    }

    const onResize = () => {
      measure()
      computeTarget()
    }

    const initTimer = window.setTimeout(() => {
      measure()
      computeTarget()
      currentFill = targetFill
    }, 220)

    measure()
    computeTarget()
    currentFill = targetFill
    rafId = window.requestAnimationFrame(updateDom)

    window.addEventListener('scroll', computeTarget, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      window.clearTimeout(initTimer)
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', computeTarget)
      window.removeEventListener('resize', onResize)
    }
  }, [activeDay, items.length])

  return (
    <section className="section-opt border-t border-white/10 bg-[#02050c] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div id="schedule" className="scroll-mt-20">
          <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
            Tentative Agenda
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
            Event Schedule
          </h2>

          <div
            role="tablist"
            aria-label="Event Day Schedule"
            className="mt-6 grid w-full grid-cols-2 rounded-full border border-white/15 bg-black p-1 sm:inline-flex sm:w-auto"
          >
            {DAY_TABS.map((tab) => {
              const isSelected = activeDay === tab.id
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setActiveDay(tab.id)}
                  className={`relative min-h-[42px] cursor-pointer rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:px-4 sm:text-xs ${
                    isSelected ? 'text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="schedule-day-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 26, mass: 0.8 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.28)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.ol
              ref={timelineRef}
              key={activeDay}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="relative mt-8 space-y-6 pl-7"
            >
              {/* Static base rail */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 bottom-2 left-[5px] w-px bg-white/15"
              />

              {/* GPU-accelerated scroll-driven blue progress rail */}
              <span
                ref={lineRef}
                aria-hidden="true"
                style={{ transform: 'scaleY(0)', transformOrigin: 'top' }}
                className="pointer-events-none absolute top-2 bottom-2 left-[4.5px] w-[2px] rounded-full bg-gradient-to-b from-blue-400 via-sky-400 to-blue-500 will-change-transform"
              />

              {/* Traveling glowing blue tip synchronized smoothly on GPU */}
              <span
                ref={tipRef}
                aria-hidden="true"
                style={{ opacity: 0, transform: 'translate3d(0, 0, 0)' }}
                className="pointer-events-none absolute top-1 left-[0.5px] z-20 h-2.5 w-2.5 rounded-full bg-sky-300 shadow-[0_0_14px_rgba(56,189,248,0.95)] will-change-transform"
              />

              {items.map((slot, idx) => {
                const isLit = idx < litCount
                return (
                  <li
                    key={slot.time + slot.title}
                    ref={(el) => {
                      itemRefs.current[idx] = el
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[27px] top-1.5 z-10 h-2.5 w-2.5 rounded-full ring-4 ring-[#02050c] transition-all duration-300 ${
                        isLit
                          ? 'scale-110 bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.85)]'
                          : 'bg-zinc-300/60'
                      }`}
                    />
                    <span
                      className={`font-mono-num text-xs font-medium transition-colors duration-300 ${
                        isLit ? 'text-blue-300' : 'text-zinc-400'
                      }`}
                    >
                      {slot.time}
                    </span>
                    <h3
                      className={`mt-1 font-display text-base font-bold transition-colors duration-300 ${
                        isLit ? 'text-white' : 'text-zinc-300'
                      }`}
                    >
                      {slot.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {slot.desc}
                    </p>
                  </li>
                )
              })}
            </motion.ol>
          </AnimatePresence>
        </div>

        <div id="faq" className="scroll-mt-20">
          <Reveal>
          <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
            Information
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
            Frequently Asked Questions
          </h2>
          </Reveal>

          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                  >
                    <span className="text-sm font-semibold text-white sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 text-sm leading-relaxed text-zinc-400">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

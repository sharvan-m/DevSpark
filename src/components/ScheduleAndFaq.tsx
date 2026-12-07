import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { SCHEDULE, FAQS } from '../data/eventData'

const DAY_TABS = [
  { id: 'day1', label: "Day 01 · DevSpark'27" },
  { id: 'day2', label: "Day 02 · PitchSpark'27" },
] as const

export default function ScheduleAndFaq() {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1')
  const [openFaq, setOpenFaq] = useState<number>(0)

  const timelineRef = useRef<HTMLOListElement | null>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const [fillPx, setFillPx] = useState(0)
  const [dotOffsets, setDotOffsets] = useState<number[]>([])

  const items = activeDay === 'day1' ? SCHEDULE.day1 : SCHEDULE.day2

  useEffect(() => {
    const measureAndUpdate = () => {
      const ol = timelineRef.current
      if (!ol) return

      const offsets = itemRefs.current
        .slice(0, items.length)
        .map((li) => (li ? li.offsetTop + 8 : 0))
      setDotOffsets(offsets)

      const rect = ol.getBoundingClientRect()
      const maxHeight = rect.height
      // Reading trigger line around 64% of viewport height (or completes cleanly near page bottom)
      const nearPageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      const triggerY = window.innerHeight * 0.64
      const rawFill = nearPageBottom ? maxHeight : triggerY - rect.top
      const clamped = Math.max(0, Math.min(maxHeight, rawFill))
      setFillPx(clamped)
    }

    let rafId = 0
    const onScrollOrResize = () => {
      window.cancelAnimationFrame(rafId)
      rafId = window.requestAnimationFrame(measureAndUpdate)
    }

    // Re-measure right after AnimatePresence settles
    const initTimer = window.setTimeout(measureAndUpdate, 220)
    measureAndUpdate()

    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      window.clearTimeout(initTimer)
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [activeDay, items.length])

  return (
    <section className="border-t border-white/10 bg-[#02050c] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div id="schedule">
          <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
            Tentative Agenda
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
            Event Schedule
          </h2>

          <div
            role="tablist"
            aria-label="Event Day Schedule"
            className="mt-6 inline-flex rounded-full border border-white/15 bg-black p-1"
          >
            {DAY_TABS.map((tab) => {
              const isSelected = activeDay === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDay(tab.id)}
                  className={`relative min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                    isSelected ? 'text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="schedule-day-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-white"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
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

              {/* Scroll-driven active blue line */}
              <span
                aria-hidden="true"
                style={{ height: `${Math.max(0, fillPx - 8)}px` }}
                className="pointer-events-none absolute top-2 left-[4.5px] w-[2px] rounded-full bg-gradient-to-b from-blue-400 via-sky-400 to-blue-500 transition-[height] duration-75"
              />

              {/* Traveling glowing blue tip that moves down the rail as you scroll */}
              {fillPx > 10 && (
                <span
                  aria-hidden="true"
                  style={{ top: `${Math.max(4, fillPx - 5)}px` }}
                  className="pointer-events-none absolute left-[1.5px] z-20 h-2.5 w-2.5 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.95)] transition-[top] duration-75"
                />
              )}

              {items.map((slot, idx) => {
                const dotY = dotOffsets[idx] ?? idx * 90
                const isLit = fillPx >= dotY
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

        <div id="faq">
          <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
            Information
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
            Frequently Asked Questions
          </h2>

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
                  {isOpen && (
                    <div className="pb-4 text-sm leading-relaxed text-zinc-400">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

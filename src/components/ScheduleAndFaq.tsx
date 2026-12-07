import { useState } from 'react'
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

  const items = activeDay === 'day1' ? SCHEDULE.day1 : SCHEDULE.day2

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
              key={activeDay}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="mt-8 space-y-6 border-l border-white/15 pl-6"
            >
              {items.map((slot, idx) => (
                <li key={slot.time + slot.title} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[28.5px] top-1.5 h-2 w-2 rounded-full ring-4 ring-[#02050c] ${
                      idx === 0 || idx === items.length - 1 ? 'bg-blue-400' : 'bg-zinc-500'
                    }`}
                  />
                  <span className="font-mono-num text-xs font-medium text-blue-300">
                    {slot.time}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-white">{slot.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {slot.desc}
                  </p>
                </li>
              ))}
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

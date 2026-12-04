import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SCHEDULE, FAQS } from '../data/eventData'

export default function ScheduleAndFaq() {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1')
  const [openFaq, setOpenFaq] = useState<number>(0)

  const items = activeDay === 'day1' ? SCHEDULE.day1 : SCHEDULE.day2

  return (
    <section className="border-t border-white/10 bg-[#04060c] py-20 sm:py-24">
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
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === 'day1'}
              onClick={() => setActiveDay('day1')}
              className={`min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                activeDay === 'day1'
                  ? 'bg-white text-black'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Day 01 · DevSpark&rsquo;27
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === 'day2'}
              onClick={() => setActiveDay('day2')}
              className={`min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                activeDay === 'day2'
                  ? 'bg-white text-black'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Day 02 · PitchSpark&rsquo;27
            </button>
          </div>

          <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {items.map((slot) => (
              <div key={slot.time + slot.title} className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
                <span className="font-mono-num text-xs font-medium text-blue-300 sm:pt-0.5">
                  {slot.time}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{slot.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {slot.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="faq">
          <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
            Information
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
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

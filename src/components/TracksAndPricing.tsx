import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { TRACKS, COMBO_PASS, EVENT_INFO } from '../data/eventData'
import Reveal from './Reveal'

const TEAM_SIZES = [1, 2, 3, 4] as const

export default function TracksAndPricing() {
  const [teamSize, setTeamSize] = useState<number>(4)

  const comboTotal = teamSize * 900
  const separateTotal = teamSize * 1150
  const totalSaved = separateTotal - comboTotal

  return (
    <section id="tracks" className="section-opt scroll-mt-20 border-t border-white/10 bg-[#02050c] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
              Tracks &amp; Pricing
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Two days. Two focused tracks.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Compete in Day 1&rsquo;s build sprint, Day 2&rsquo;s startup &amp; IPR challenge, or
            unlock both days with the Combo Pass.
          </p>
        </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {TRACKS.map((track, idx) => (
            <Reveal key={track.id} delay={idx * 0.08} className="flex">
            <div
              className="flex w-full flex-col justify-between rounded-2xl border border-white/12 bg-[#050811] p-7 transition-colors hover:border-white/25 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                    {track.day}
                  </span>
                  <span className="font-mono-num text-xs text-zinc-400">{track.date}</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {track.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-400">{track.subtitle}</p>

                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-2.5 gap-y-1 border-y border-white/10 py-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                      {track.fee}
                    </span>
                    <span className="text-sm text-zinc-400">/ {track.feeNote}</span>
                  </div>
                  <span className="font-mono-num text-xs text-zinc-400">
                    {track.teamSize}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                  {track.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <div className="mb-4 flex items-center justify-between text-xs text-zinc-400">
                  <span>{track.perks}</span>
                  <span className="font-mono-num text-zinc-300">
                    {teamSize} {teamSize === 1 ? 'member' : 'members'}: ₹
                    {((track.id === 'devspark' ? 650 : 500) * teamSize).toLocaleString('en-IN')}/-
                  </span>
                </div>
                <a
                  href={EVENT_INFO.registerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  Register for {track.name}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            </Reveal>
          ))}
        </div>

        {/* Combo Pass + Team Fee Calculator */}
        <Reveal delay={0.1}>
        <div className="mt-6 rounded-2xl border border-white/15 bg-[#050811] p-7 sm:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.22em] text-blue-400">
                  {COMBO_PASS.title}
                </span>
                <span className="font-mono-num text-xs text-zinc-400">
                  · {COMBO_PASS.savings}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {COMBO_PASS.events}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
                {COMBO_PASS.note}
              </p>

              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <span className="font-mono-num text-xs uppercase tracking-[0.18em] text-zinc-400">
                  Team Size:
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    role="radiogroup"
                    aria-label="Team size"
                    className="inline-flex rounded-full border border-white/15 bg-black/70 p-1"
                  >
                    {TEAM_SIZES.map((size) => {
                      const isSelected = teamSize === size
                      return (
                        <motion.button
                          key={size}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          whileTap={{ scale: 0.92 }}
                          onClick={() => setTeamSize(size)}
                          className={`relative min-h-[38px] min-w-[44px] cursor-pointer rounded-full px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                            isSelected ? 'text-black' : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="team-size-pill"
                              transition={{ type: 'spring', stiffness: 380, damping: 26, mass: 0.8 }}
                              className="absolute inset-0 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.28)]"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{size}</span>
                        </motion.button>
                      )
                    })}
                  </div>
                  <span className="font-mono-num text-xs text-zinc-300">
                    Save ₹{totalSaved.toLocaleString('en-IN')}/-
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="sm:min-w-[230px]">
                <p className="font-mono-num text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  {teamSize === 1 ? 'Per Participant' : `Team of ${teamSize} Total`}
                </p>
                <div className="mt-1 flex items-baseline gap-2.5 whitespace-nowrap">
                  <span className="font-display font-mono-num text-3xl font-extrabold text-white sm:text-4xl">
                    ₹{comboTotal.toLocaleString('en-IN')}/-
                  </span>
                  <span className="font-mono-num text-sm text-zinc-400 line-through">
                    ₹{separateTotal.toLocaleString('en-IN')}/-
                  </span>
                </div>
                <p className="mt-1 font-mono-num text-xs text-zinc-400">
                  {teamSize} × {COMBO_PASS.price} per participant
                </p>
              </div>

              <a
                href={EVENT_INFO.registerUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:w-auto"
              >
                Get Combo Pass
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { TRACKS, COMBO_PASS, EVENT_INFO } from '../data/eventData'

const TEAM_SIZES = [1, 2, 3, 4] as const

export default function TracksAndPricing() {
  const [teamSize, setTeamSize] = useState<number>(4)

  const comboTotal = teamSize * 900
  const separateTotal = teamSize * 1150
  const totalSaved = separateTotal - comboTotal

  return (
    <section id="tracks" className="scroll-mt-20 border-t border-white/10 bg-[#02050c] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
              Tracks &amp; Pricing
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Two days. Two focused arenas.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Compete in Day 1&rsquo;s build sprint, Day 2&rsquo;s startup &amp; IPR challenge, or
            unlock both days with the Combo Pass.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {TRACKS.map((track, index) => (
            <div
              key={track.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#060a15] p-7 transition-colors hover:border-blue-400/40 sm:p-8"
            >
              {/* Subtle top highlight line on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent opacity-40 transition-opacity group-hover:opacity-100"
              />

              <div>
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                    Arena 0{index + 1} · {track.day}
                  </span>
                  <span className="font-mono-num text-xs text-zinc-400">
                    {track.date}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {track.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-400">{track.subtitle}</p>

                <div className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-y border-white/10 py-5">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-white">
                    {track.fee}
                  </span>
                  <span className="text-sm text-zinc-400">/ {track.feeNote}</span>
                  <span className="ml-auto font-mono-num text-xs text-zinc-400">
                    {track.teamSize}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                  {track.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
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
          ))}
        </div>

        {/* Flagship Combo Pass + Interactive Team Fee Estimator */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-blue-400/30 bg-gradient-to-br from-[#070d1e] via-[#050812] to-[#03050c] p-7 sm:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.22em] text-blue-300">
                  {COMBO_PASS.title}
                </span>
                <span className="font-mono-num text-xs text-blue-200/80">
                  · {COMBO_PASS.savings}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {COMBO_PASS.events}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
                {COMBO_PASS.note}
              </p>

              {/* Interactive Team Size Selector */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <span className="font-mono-num text-xs uppercase tracking-[0.18em] text-zinc-400">
                  Estimate Team Total:
                </span>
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
                        className={`relative min-h-[36px] min-w-[44px] cursor-pointer rounded-full px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                          isSelected ? 'text-black' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="team-size-pill"
                            transition={{ type: 'spring', stiffness: 280, damping: 15, mass: 0.85 }}
                            className="absolute inset-0 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.28)]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{size}</span>
                      </motion.button>
                    )
                  })}
                </div>
                <span className="font-mono-num text-xs text-blue-300">
                  Save ₹{totalSaved.toLocaleString('en-IN')}/- as a team of {teamSize}
                </span>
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
                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                Get Combo Pass
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

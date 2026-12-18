import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { EVENT_INFO, HACKATHON_PASS } from '../data/eventData'
import Reveal from './Reveal'

const TEAM_SIZES = [1, 2, 3, 4] as const

export default function TracksAndPricing() {
  const [teamSize, setTeamSize] = useState<number>(4)
  const teamTotal = teamSize * HACKATHON_PASS.feePerParticipant

  return (
    <section id="tracks" className="section-opt scroll-mt-20 border-t border-white/10 bg-[#02050c] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
                Registration &amp; Fees
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                DevSpark&rsquo;27 Hackathon Pass
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              Open to student teams of 1 to 4 members across India. Pick a theme, define your
              problem statement, and build a working prototype.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 rounded-2xl border border-white/12 bg-[#050811] p-7 sm:p-10">
            <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              {/* Left: Hackathon Details */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                    National-Level Hackathon
                  </span>
                  <span className="font-mono-num text-xs text-zinc-400">
                    {HACKATHON_PASS.dates}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {HACKATHON_PASS.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-400">
                  {HACKATHON_PASS.teamSize} · {HACKATHON_PASS.perks}
                </p>

                <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                  {HACKATHON_PASS.highlights.map((item) => (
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

              {/* Right: Team Fee Estimator & CTA */}
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#03060e] p-6 sm:p-7">
                <div>
                  <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                    <div>
                      <span className="font-mono-num text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                        Entry Fee
                      </span>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                          {HACKATHON_PASS.feeDisplay}
                        </span>
                        <span className="text-xs text-zinc-400">/ {HACKATHON_PASS.feeNote}</span>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Team Size Selector */}
                  <div className="mt-5 flex flex-col gap-3">
                    <span className="font-mono-num text-xs uppercase tracking-[0.18em] text-zinc-400">
                      Team Size
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Team size"
                      className="inline-flex w-fit rounded-full border border-white/15 bg-black/70 p-1"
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
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="font-mono-num text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                      {teamSize === 1 ? 'Solo Entry Total' : `Team of ${teamSize} Total`}
                    </p>
                    <p className="mt-1 font-display font-mono-num text-3xl font-extrabold text-white sm:text-4xl">
                      ₹{teamTotal.toLocaleString('en-IN')}/-
                    </p>
                    <p className="mt-1 font-mono-num text-xs text-zinc-400">
                      {teamSize} × {HACKATHON_PASS.feeDisplay} per participant
                    </p>
                  </div>
                </div>

                <a
                  href={EVENT_INFO.registerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  Register Team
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

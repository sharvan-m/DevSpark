import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DEVSPARK_SPEC, PITCHSPARK_SPEC } from '../data/eventData'
import type { RubricCriterion } from '../types/event'
import Reveal from './Reveal'

const TRACK_TABS = [
  { id: 'devspark', label: "DevSpark'27 · Hackathon" },
  { id: 'pitchspark', label: "PitchSpark'27 · Startup & IP" },
] as const

interface RubricTableProps {
  title: string
  total: number
  subtitle?: string
  criteria: RubricCriterion[]
}

function RubricTable({ title, total, subtitle, criteria }: RubricTableProps) {
  return (
    <div className="rounded-2xl border border-white/12 bg-[#060a15] p-6 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <h4 className="font-display text-lg font-bold text-white sm:text-xl">{title}</h4>
          {subtitle && <p className="mt-1 text-xs text-zinc-400 sm:text-sm">{subtitle}</p>}
        </div>
        <span className="border-l-2 border-blue-400 pl-2.5 font-mono-num text-xs font-semibold text-blue-300">
          Total · {total} Marks
        </span>
      </div>

      <div className="mt-2 divide-y divide-white/10">
        {criteria.map((row) => {
          const pct = Math.round((row.marks / total) * 100)
          return (
            <div key={row.name} className="py-3.5">
              <div className="flex items-baseline justify-between gap-4">
                <div className="text-sm font-semibold text-white">{row.name}</div>
                <div className="shrink-0 font-mono-num text-xs font-semibold text-blue-300">
                  {row.marks} / {total}
                </div>
              </div>
              <div className="mt-1 text-xs leading-relaxed text-zinc-400">{row.eval}</div>
              <div className="mt-2.5 h-[2px] w-full overflow-hidden bg-white/[0.08]">
                <div
                  style={{ width: `${pct}%` }}
                  className="h-full bg-blue-400/80"
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function EventFormatsAndJudging() {
  const [activeTrack, setActiveTrack] = useState<'devspark' | 'pitchspark'>('devspark')
  const [pitchRoundIdx, setPitchRoundIdx] = useState(0)

  const currentRound = PITCHSPARK_SPEC.rounds[pitchRoundIdx]

  return (
    <section id="judging" className="section-opt scroll-mt-20 border-t border-white/10 bg-[#03060f] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
              Formats &amp; Evaluation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Event Formats &amp; Judging Criteria
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              {activeTrack === 'devspark' ? DEVSPARK_SPEC.overview : PITCHSPARK_SPEC.overview}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Event Track Formats and Judging"
            className="grid w-full grid-cols-2 rounded-full border border-white/15 bg-black p-1 sm:inline-flex sm:w-auto sm:shrink-0"
          >
            {TRACK_TABS.map((tab) => {
              const isSelected = activeTrack === tab.id
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setActiveTrack(tab.id)}
                  className={`relative min-h-[42px] cursor-pointer rounded-full px-3 py-2 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:px-5 sm:text-xs ${
                    isSelected ? 'text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="judging-track-pill"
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
        </div>
        </Reveal>

        <AnimatePresence mode="wait">
        {activeTrack === 'devspark' ? (
          <motion.div
            key="devspark"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mt-10 space-y-10"
          >
            <div className="grid gap-6 lg:grid-cols-2">
              {DEVSPARK_SPEC.formats.map((fmt) => (
                <div
                  key={fmt.id}
                  className="rounded-2xl border border-white/12 bg-[#060a15] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                      {fmt.badge}
                    </span>
                    <span className="font-mono-num text-xs text-zinc-300">{fmt.prizes}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white">{fmt.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{fmt.summary}</p>

                  <ol className="mt-6 divide-y divide-white/[0.07] border-t border-white/10 text-sm text-zinc-300">
                    {fmt.steps.map((step, i) => (
                      <li key={step} className="flex items-start gap-3.5 py-3">
                        <span className="font-mono-num mt-0.5 text-xs font-semibold text-blue-400">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {DEVSPARK_SPEC.reviews.map((rev) => (
                <RubricTable
                  key={rev.id}
                  title={rev.title}
                  total={rev.total}
                  subtitle={rev.description}
                  criteria={rev.criteria}
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="pitchspark"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mt-10 space-y-10"
          >
            <div className="grid gap-6 lg:grid-cols-2">
              {PITCHSPARK_SPEC.paths.map((path) => (
                <div
                  key={path.badge}
                  className="rounded-2xl border border-white/12 bg-[#060a15] p-6 sm:p-8"
                >
                  <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                    {path.badge}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{path.title}</h3>
                  <p className="mt-4 border-l-2 border-blue-400 bg-black/40 px-4 py-3 font-mono-num text-xs text-blue-200">
                    {path.flow}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{path.note}</p>
                </div>
              ))}
            </div>

            <div>
              <div
                role="tablist"
                aria-label="PitchSpark Rounds"
                className="mb-5 grid w-full grid-cols-3 rounded-full border border-white/15 bg-black p-1 sm:inline-flex sm:w-auto"
              >
                {PITCHSPARK_SPEC.rounds.map((round, idx) => {
                  const isSelected = pitchRoundIdx === idx
                  return (
                    <motion.button
                      key={round.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => setPitchRoundIdx(idx)}
                      className={`relative min-h-[42px] cursor-pointer rounded-full px-2.5 py-2 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:px-4 sm:text-xs ${
                        isSelected ? 'text-black' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="pitch-round-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 26, mass: 0.8 }}
                          className="absolute inset-0 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.28)]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 sm:hidden">Round 0{idx + 1}</span>
                      <span className="relative z-10 hidden sm:inline">{round.tab}</span>
                    </motion.button>
                  )
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRound.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                >
                  <RubricTable
                    title={currentRound.title}
                    total={currentRound.total}
                    subtitle={currentRound.outcome}
                    criteria={currentRound.criteria}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </section>
  )
}

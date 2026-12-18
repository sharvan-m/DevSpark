import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DEVSPARK_SPEC } from '../data/eventData'
import type { RubricCriterion } from '../types/event'
import Reveal from './Reveal'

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
                <div style={{ width: `${pct}%` }} className="h-full bg-blue-400/80" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function EventFormatsAndJudging() {
  const [reviewIdx, setReviewIdx] = useState(0)
  const currentReview = DEVSPARK_SPEC.reviews[reviewIdx]

  return (
    <section id="judging" className="section-opt scroll-mt-20 border-t border-white/10 bg-[#03060f] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
                Formats &amp; Evaluation
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Hackathon Formats &amp; Judging Criteria
              </h2>
            </div>
            <p className="max-w-xl text-sm text-zinc-400">{DEVSPARK_SPEC.overview}</p>
          </div>
        </Reveal>

        <div className="mt-10 space-y-12">
          {/* Proposed Event Formats */}
          <div className="grid gap-6 lg:grid-cols-2">
            {DEVSPARK_SPEC.formats.map((fmt, idx) => (
              <Reveal key={fmt.id} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-white/12 bg-[#060a15] p-6 sm:p-8">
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
              </Reveal>
            ))}
          </div>

          {/* Judging Reviews Switcher + Side-by-Side Desktop View */}
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Evaluation Rubrics
              </h3>
              <div
                role="tablist"
                aria-label="Hackathon Judging Reviews"
                className="grid w-full grid-cols-2 rounded-full border border-white/15 bg-black p-1 sm:inline-flex sm:w-auto"
              >
                {DEVSPARK_SPEC.reviews.map((rev, idx) => {
                  const isSelected = reviewIdx === idx
                  return (
                    <motion.button
                      key={rev.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => setReviewIdx(idx)}
                      className={`relative min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                        isSelected ? 'text-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="devspark-review-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 26, mass: 0.8 }}
                          className="absolute inset-0 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.28)]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">
                        Review 0{idx + 1} · {rev.total} Marks
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                <RubricTable
                  title={currentReview.title}
                  total={currentReview.total}
                  subtitle={currentReview.description}
                  criteria={currentReview.criteria}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

import { DEVSPARK_SPEC } from '../data/eventData'
import type { RubricCriterion } from '../types/event'
import Reveal from './Reveal'

interface RubricTableProps {
  indexLabel: string
  title: string
  total: number
  subtitle?: string
  criteria: RubricCriterion[]
}

function RubricTable({ indexLabel, title, total, subtitle, criteria }: RubricTableProps) {
  return (
    <div className="ds-panel flex h-full flex-col p-5 sm:p-7">
      <div className="border-b border-white/10 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
            {indexLabel}
          </span>
          <span className="inline-flex items-center rounded border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono-num text-[11px] font-semibold text-zinc-200">
            {total} MARKS
          </span>
        </div>
        <h4 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">{title}</h4>
        {subtitle && <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">{subtitle}</p>}
      </div>

      <div className="mt-2 divide-y divide-white/[0.08]">
        {criteria.map((row, idx) => {
          const pct = Math.round((row.marks / total) * 100)
          return (
            <div key={row.name} className="py-3.5">
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono-num text-[10px] text-zinc-500">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-white">{row.name}</span>
                </div>
                <div className="shrink-0 font-mono-num text-xs font-semibold text-zinc-200">
                  {row.marks} <span className="text-zinc-500">/ {total}</span>
                </div>
              </div>
              <div className="mt-1 pl-[1.6rem] text-xs leading-relaxed text-zinc-400">{row.eval}</div>
              <div className="mt-2.5 pl-[1.6rem]">
                <div className="ds-meter-track">
                  <div style={{ width: `${pct}%` }} className="ds-meter-fill" />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function EventFormatsAndJudging() {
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
                <div className="ds-panel h-full p-6 sm:p-8">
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

          {/* Judging Reviews — Side-by-Side Comparison */}
          <div>
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Evaluation Rubrics
              </h3>
              <span className="font-mono-num text-xs uppercase tracking-[0.2em] text-zinc-400">
                Review 01 &amp; Review 02
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {DEVSPARK_SPEC.reviews.map((rev, idx) => (
                <Reveal key={rev.id} delay={idx * 0.08}>
                  <RubricTable
                    indexLabel={`Evaluation // 0${idx + 1}`}
                    title={rev.title}
                    total={rev.total}
                    subtitle={rev.description}
                    criteria={rev.criteria}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

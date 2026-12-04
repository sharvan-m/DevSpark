import { ArrowUpRight, Check } from 'lucide-react'
import { TRACKS, COMBO_PASS, EVENT_INFO } from '../data/eventData'

export default function TracksAndPricing() {
  return (
    <section id="tracks" className="border-t border-white/10 bg-black py-20 sm:py-24">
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
          {TRACKS.map((track) => (
            <div
              key={track.id}
              className="surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-num text-xs font-medium uppercase tracking-[0.18em] text-blue-300">
                    {track.day} · {track.date}
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 font-mono-num text-xs text-zinc-300">
                    {track.teamSize}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {track.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-400">{track.subtitle}</p>

                <div className="mt-6 flex items-baseline gap-2 border-y border-white/10 py-5">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-white">
                    {track.fee}
                  </span>
                  <span className="text-sm text-zinc-400">/ {track.feeNote}</span>
                  <span className="ml-auto text-xs text-zinc-400">{track.perks}</span>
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

              <a
                href={EVENT_INFO.registerUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                Register for {track.name}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-blue-400/30 bg-[#070b14] p-7 sm:p-9">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                  {COMBO_PASS.title}
                </span>
                <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 font-mono-num text-xs font-medium text-blue-300">
                  {COMBO_PASS.savings}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {COMBO_PASS.events}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{COMBO_PASS.note}</p>
            </div>

            <div className="flex w-full flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between lg:w-auto lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="font-mono-num text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  Combo Price
                </p>
                <div className="mt-0.5 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    {COMBO_PASS.price}
                  </span>
                  <span className="font-mono-num text-sm text-zinc-400 line-through">
                    {COMBO_PASS.originalPrice}
                  </span>
                </div>
              </div>

              <a
                href={EVENT_INFO.registerUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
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

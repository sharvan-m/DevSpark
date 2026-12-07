import { EVENT_INFO, ORGANIZERS } from '../data/eventData'

export default function PrizePool() {
  return (
    <section id="prizes" className="relative overflow-hidden border-t border-blue-400/20 bg-[#03060f] py-14 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_75%_100%_at_50%_0%,rgba(59,130,246,0.18),transparent)]"
      />
      <div aria-hidden="true" className="orbital-grid-lines pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4">
          {ORGANIZERS.map((org) => (
            <div key={org.short} className="bg-[#05070e] px-5 py-4">
              <div className="font-display text-sm font-bold tracking-tight text-white">
                {org.short}
              </div>
              <div className="mt-0.5 text-xs text-zinc-400">{org.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono-num text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Total Prize Pool
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white">
              {EVENT_INFO.prizePool}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Cash awards &amp; recognition across both tracks
            </p>
          </div>

          <div>
            <p className="font-mono-num text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Event Dates
            </p>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
              24–25 Sept 2027
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Two full days on campus at {EVENT_INFO.venue}
            </p>
          </div>

          <div>
            <p className="font-mono-num text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Team Format
            </p>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
              Up to 4 Members
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Open to all engineering &amp; technology students
            </p>
          </div>

          <div>
            <p className="font-mono-num text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Hospitality
            </p>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
              Lunch Included
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Meals &amp; refreshments covered on registered days
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

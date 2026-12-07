import { EVENT_INFO, ORGANIZERS } from '../data/eventData'

const PILLARS = [
  { code: '01', title: 'Innovate', desc: 'Five themes, original problem statements' },
  { code: '02', title: 'Build', desc: 'Working prototypes reviewed live' },
  { code: '03', title: 'Pitch', desc: 'Venture viability & prior-art check' },
  { code: '04', title: 'Impact', desc: 'IP, publication & funding support' },
] as const

export default function PrizePool() {
  return (
    <section id="prizes" className="scroll-mt-24 relative overflow-hidden pb-16 pt-4 sm:pb-24">
      <div aria-hidden="true" className="orbital-grid-lines pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Floating Translucent Organizers Strip */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:grid-cols-4">
          {ORGANIZERS.map((org, idx) => (
            <div
              key={org.short}
              className="group bg-[#050914]/90 px-5 py-5 transition-colors hover:bg-[#081024]"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold tracking-tight text-white">
                  {org.short}
                </span>
                <span className="font-mono-num text-[10px] text-blue-400/70">
                  0{idx + 1}
                </span>
              </div>
              <div className="mt-1 text-xs text-zinc-400">{org.sub}</div>
            </div>
          ))}
        </div>

        {/* Editorial Event Showcase + Monumental Prize Pool */}
        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono-num text-xs font-medium uppercase tracking-[0.24em] text-blue-400">
                {EVENT_INFO.department} · {EVENT_INFO.edition}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl">
                Where student engineering meets intellectual property.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Hosted by KPR Institute of Engineering and Technology in collaboration with IEEE,
                IEEE Computer Society, and IEEE CS SYP High Impact Zonal Events—DEVSPARK &rsquo;27
                unites a national-level hackathon with a three-round startup and patent challenge.
              </p>
            </div>

            {/* 4 Pillars */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
              {PILLARS.map((pillar) => (
                <div key={pillar.code}>
                  <span className="font-mono-num text-[11px] font-semibold text-blue-400">
                    {pillar.code}
                  </span>
                  <div className="mt-1 font-display text-base font-bold text-white">
                    {pillar.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Monumental Prize & Spec Panel */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-400/25 bg-[#060b18] p-7 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl"
              />

              <div className="relative">
                <span className="font-mono-num text-[11px] font-medium uppercase tracking-[0.24em] text-blue-300">
                  Total Prize Pool
                </span>
                <p className="mt-2 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
                  {EVENT_INFO.prizePool}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  Cash awards, official IEEE certification, publication &amp; IP guidance, and
                  startup funding support across both arenas.
                </p>
              </div>

              <dl className="relative mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
                <div className="bg-[#040711] p-4">
                  <dt className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Dates
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">
                    24–25 Sept 2027
                  </dd>
                </div>
                <div className="bg-[#040711] p-4">
                  <dt className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Venue
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">
                    KPRIET, CBE
                  </dd>
                </div>
                <div className="bg-[#040711] p-4">
                  <dt className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Team Size
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">
                    1–4 Members
                  </dd>
                </div>
                <div className="bg-[#040711] p-4">
                  <dt className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Hospitality
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">
                    Lunch Included
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

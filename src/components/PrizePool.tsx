import { EVENT_INFO, ORGANIZERS } from '../data/eventData'
import Reveal from './Reveal'

const PILLARS = [
  { title: 'Innovate', desc: 'Five themes, original problem statements' },
  { title: 'Architect', desc: 'System design & feasible tech stack' },
  { title: 'Build', desc: 'Working prototypes evaluated live' },
  { title: 'Impact', desc: 'Scalable real-world solutions' },
] as const

export default function PrizePool() {
  return (
    <section id="prizes" className="scroll-mt-24 relative overflow-hidden pb-16 pt-4 sm:pb-24">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Clean Translucent Organizers Strip */}
        <Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-sm sm:grid-cols-4">
            {ORGANIZERS.map((org) => (
              <div
                key={org.short}
                className="bg-[#050811]/95 px-5 py-5 transition-colors hover:bg-[#080e1d]"
              >
                <div className="font-display text-sm font-bold tracking-tight text-white">
                  {org.short}
                </div>
                <div className="mt-1 text-xs text-zinc-400">{org.sub}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Editorial Event Showcase + Prize Pool */}
        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-12">
          <Reveal className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
                {EVENT_INFO.department} · {EVENT_INFO.edition}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl">
                Where student engineering becomes working reality.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Hosted by KPR Institute of Engineering and Technology in collaboration with IEEE,
                IEEE Computer Society, and IEEE CS SYP High Impact Zonal Events—DEVSPARK &rsquo;27
                is a national-level hackathon challenging teams to build working prototypes across
                five themes.
              </p>
            </div>

            {/* 4 Pillars */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              {PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <div className="font-display text-base font-bold text-white">
                    {pillar.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right Prize & Spec Panel */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#050811] p-7 sm:p-8">
              <div>
                <span className="font-mono-num text-[11px] font-medium uppercase tracking-[0.22em] text-blue-400">
                  Total Prize Pool
                </span>
                <p className="mt-2 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
                  {EVENT_INFO.prizePool}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  Cash awards and official IEEE certification for top-performing hackathon teams.
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
                <div className="bg-[#03060e] p-4">
                  <dt className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Dates
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">
                    19–20 Feb 2027
                  </dd>
                </div>
                <div className="bg-[#03060e] p-4">
                  <dt className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Venue
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">
                    KPRIET, Coimbatore
                  </dd>
                </div>
                <div className="bg-[#03060e] p-4">
                  <dt className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Team Size
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">
                    1–4 Members
                  </dd>
                </div>
                <div className="bg-[#03060e] p-4">
                  <dt className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Hospitality
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">
                    All Meals &amp; T-Shirt
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

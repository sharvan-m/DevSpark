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
          <div className="ds-panel grid grid-cols-2 gap-px overflow-hidden sm:grid-cols-4">
            {ORGANIZERS.map((org) => (
              <div
                key={org.short}
                className="border-white/[0.08] bg-[#0b0b0e] px-5 py-5 transition-colors hover:bg-[#121216] sm:[&:not(:last-child)]:border-r"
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
            <div className="ds-panel flex h-full flex-col justify-between p-5 sm:p-8">
              <div>
                <span className="font-mono-num text-[10px] font-medium uppercase tracking-[0.18em] text-blue-400 sm:text-[11px] sm:tracking-[0.22em]">
                  Total Prize Pool
                </span>
                <p className="mt-2 whitespace-nowrap font-mono-num text-[2rem] font-bold tracking-tight text-white min-[390px]:text-4xl sm:text-5xl xl:text-[3.4rem]">
                  {EVENT_INFO.prizePool}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  Cash awards and official IEEE certification for top-performing hackathon teams.
                </p>
              </div>

              <dl className="ds-panel-soft mt-6 grid grid-cols-2 gap-px overflow-hidden bg-white/[0.08] sm:mt-8">
                <div className="bg-[#060608] p-3 sm:p-4">
                  <dt className="font-mono-num text-[9px] uppercase tracking-[0.16em] text-zinc-400 sm:text-[10px] sm:tracking-[0.2em]">
                    Dates
                  </dt>
                  <dd className="mt-1 font-mono-num text-xs font-bold leading-snug text-white sm:text-sm">
                    19–20 Feb 2027
                  </dd>
                </div>
                <div className="bg-[#060608] p-3 sm:p-4">
                  <dt className="font-mono-num text-[9px] uppercase tracking-[0.16em] text-zinc-400 sm:text-[10px] sm:tracking-[0.2em]">
                    Venue
                  </dt>
                  <dd className="mt-1 font-display text-xs font-bold leading-snug text-white sm:text-sm">
                    KPRIET, Coimbatore
                  </dd>
                </div>
                <div className="bg-[#060608] p-3 sm:p-4">
                  <dt className="font-mono-num text-[9px] uppercase tracking-[0.16em] text-zinc-400 sm:text-[10px] sm:tracking-[0.2em]">
                    Team Size
                  </dt>
                  <dd className="mt-1 font-mono-num text-xs font-bold leading-snug text-white sm:text-sm">
                    1–4 Members
                  </dd>
                </div>
                <div className="bg-[#060608] p-3 sm:p-4">
                  <dt className="font-mono-num text-[9px] uppercase tracking-[0.16em] text-zinc-400 sm:text-[10px] sm:tracking-[0.2em]">
                    Hospitality
                  </dt>
                  <dd className="mt-1 font-display text-xs font-bold leading-snug text-white sm:text-sm">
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

import { useEffect, useState } from 'react'
import { Calendar, MapPin } from 'lucide-react'
import { EVENT_INFO } from '../data/eventData'
import GlobeCanvas from './GlobeCanvas'

interface Countdown {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeRemaining(targetISO: string): Countdown | null {
  const diff = new Date(targetISO).getTime() - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function Hero() {
  const [countdown, setCountdown] = useState<Countdown | null>(() =>
    getTimeRemaining(EVENT_INFO.targetDateISO)
  )

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getTimeRemaining(EVENT_INFO.targetDateISO))
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-black pt-24 pb-10 sm:pt-28 sm:pb-14"
    >
      <GlobeCanvas />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 text-center sm:px-8">
        <p className="font-mono-num text-[11px] font-medium uppercase tracking-[0.28em] text-blue-300/90 sm:text-xs">
          {EVENT_INFO.department} · KPRIET × IEEE
        </p>

        <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
          <img
            src={`${import.meta.env.BASE_URL}devspark-logo.png`}
            alt="DEVSPARK official logo"
            className="h-14 w-auto object-contain sm:h-20"
          />
          <h1 className="font-display text-5xl font-extrabold tracking-[-0.03em] text-white sm:text-7xl md:text-8xl">
            DEVSPARK <span className="text-blue-400">&rsquo;27</span>
          </h1>
        </div>

        <p className="mt-2.5 text-xs font-medium uppercase tracking-[0.24em] text-zinc-300 sm:text-sm">
          {EVENT_INFO.subtitle}
        </p>
      </div>

      <div className="relative z-10 mx-auto mt-16 grid w-full max-w-7xl items-end gap-8 px-5 sm:mt-24 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-300">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 backdrop-blur-md">
              <Calendar className="h-3.5 w-3.5 text-blue-400" />
              {EVENT_INFO.dates}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-blue-400" />
              {EVENT_INFO.venue}
            </span>
          </div>

          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
            Build something
            <br />
            worth patenting.
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
            Two days of national-level engineering, startup pitching, and IPR innovation at
            KPR Institute of Engineering and Technology.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={EVENT_INFO.registerUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              Register Now
            </a>
            <a
              href="#tracks"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-black/45 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              See tracks &amp; fees
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <div className="rounded-2xl border border-white/15 bg-black/65 p-5 backdrop-blur-xl sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <span className="font-mono-num text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                Event Brief · {EVENT_INFO.edition}
              </span>
              {countdown && (
                <span className="font-mono-num text-xs font-medium text-blue-300">
                  {countdown.days}d {String(countdown.hours).padStart(2, '0')}h{' '}
                  {String(countdown.minutes).padStart(2, '0')}m
                </span>
              )}
            </div>

            <dl className="divide-y divide-white/10 text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-zinc-400">Total Prize Pool</dt>
                <dd className="font-display text-lg font-bold text-white">
                  {EVENT_INFO.prizePool}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-zinc-400">Day 01 · DevSpark&rsquo;27</dt>
                <dd className="font-mono-num font-medium text-zinc-100">Hackathon · ₹650</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-zinc-400">Day 02 · PitchSpark&rsquo;27</dt>
                <dd className="font-mono-num font-medium text-zinc-100">Pitch &amp; IPR · ₹500</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-zinc-400">Combo Pass (Both Days)</dt>
                <dd className="font-mono-num font-semibold text-blue-300">₹900/-</dd>
              </div>
            </dl>

            <div className="mt-2 border-t border-white/10 pt-3 text-xs text-zinc-400">
              Max 4 Members Per Team · Lunch &amp; Refreshments Included
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

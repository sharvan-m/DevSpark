import { useEffect, useRef, useState } from 'react'
import { Calendar, MapPin, ChevronDown } from 'lucide-react'
import { EVENT_INFO } from '../data/eventData'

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

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val))
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [progress, setProgress] = useState(0)
  const [countdown, setCountdown] = useState<Countdown | null>(() =>
    getTimeRemaining(EVENT_INFO.targetDateISO)
  )

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getTimeRemaining(EVENT_INFO.targetDateISO))
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let duration = 10.04
    let targetProgress = 0
    let smoothedProgress = 0
    let rafId = 0

    const onLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        duration = video.duration
      }
      video.pause()
      video.currentTime = 0
    }

    if (video.readyState >= 1) {
      onLoadedMetadata()
    } else {
      video.addEventListener('loadedmetadata', onLoadedMetadata)
    }

    const computeScrollProgress = () => {
      const rect = section.getBoundingClientRect()
      const maxTravel = Math.max(section.offsetHeight - window.innerHeight, 1)
      targetProgress = clamp01(-rect.top / maxTravel)
    }

    computeScrollProgress()
    window.addEventListener('scroll', computeScrollProgress, { passive: true })
    window.addEventListener('resize', computeScrollProgress, { passive: true })

    const tick = () => {
      if (prefersReducedMotion) {
        smoothedProgress = targetProgress
      } else {
        smoothedProgress += (targetProgress - smoothedProgress) * 0.14
        if (Math.abs(targetProgress - smoothedProgress) < 0.0005) {
          smoothedProgress = targetProgress
        }
      }

      if (!prefersReducedMotion && video.readyState >= 2) {
        const desiredTime = Math.min(smoothedProgress * duration, Math.max(duration - 0.02, 0))
        if (Math.abs(video.currentTime - desiredTime) > 0.012) {
          video.currentTime = desiredTime
        }
      }

      setProgress((prev) => (Math.abs(prev - smoothedProgress) > 0.002 ? smoothedProgress : prev))
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
      window.removeEventListener('scroll', computeScrollProgress)
      window.removeEventListener('resize', computeScrollProgress)
    }
  }, [])

  // Phase opacities across the 320vh scroll runway
  const introOpacity = clamp01(1 - progress / 0.36)
  const midCalloutOpacity =
    progress < 0.34
      ? 0
      : progress < 0.5
        ? clamp01((progress - 0.34) / 0.16)
        : clamp01(1 - (progress - 0.72) / 0.16)

  // Post-video transition starts at 84% scroll (right as the 10.04s globe finishes)
  const endTransition = clamp01((progress - 0.84) / 0.16)
  const videoOpacity = 1 - endTransition * 0.92

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-[320vh] bg-black"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-black pt-24 pb-10 sm:pt-28 sm:pb-12">
        {/* Layer 1: Scroll-scrubbed static-until-scroll Earth globe video */}
        <video
          ref={videoRef}
          src={`${import.meta.env.BASE_URL}hero-globe.mp4`}
          poster={`${import.meta.env.BASE_URL}hero-globe-start.jpg`}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          style={{ opacity: videoOpacity }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom"
        />

        {/* Layer 2: Post-video Orbital Meridian Grid style emerging where the video ends */}
        <div
          aria-hidden="true"
          style={{ opacity: endTransition }}
          className="pointer-events-none absolute inset-0 orbital-afterglow transition-opacity duration-150"
        >
          <div className="orbital-grid-lines absolute inset-0 opacity-60" />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#03060f] via-[#040a1a]/70 to-transparent" />
        </div>

        {/* Contrast vignettes so typography stays crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 to-transparent"
        />

        {/* Top of Globe Centerpiece (fades out cleanly before mid-scroll callout enters) */}
        <div
          style={{ opacity: clamp01(1 - (progress - 0.22) / 0.16) }}
          className="relative z-10 mx-auto w-full max-w-7xl px-5 text-center sm:px-8"
        >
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

        {/* Mid-scroll unobstructed globe callout — positioned high in dark space above the globe horizon */}
        <div
          style={{
            opacity: midCalloutOpacity,
            transform: `translateY(${(1 - midCalloutOpacity) * 14}px)`,
          }}
          className="pointer-events-none absolute inset-x-0 top-[22%] z-10 px-5 text-center sm:top-[24%]"
        >
          <p className="font-mono-num text-xs font-medium uppercase tracking-[0.34em] text-blue-300">
            INNOVATE · BUILD · PITCH · IMPACT
          </p>
          <p className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {EVENT_INFO.dates} · {EVENT_INFO.venue}
          </p>
          <p className="mt-2 font-mono-num text-sm text-zinc-300">
            Total Prize Pool {EVENT_INFO.prizePool}
          </p>
        </div>

        {/* Bottom Left & Right Details (Phase 1: 0% -> 36% scroll) */}
        <div
          style={{
            opacity: introOpacity,
            pointerEvents: introOpacity > 0.15 ? 'auto' : 'none',
            transform: `translateY(${(1 - introOpacity) * -18}px)`,
          }}
          className="relative z-10 mx-auto mt-auto grid w-full max-w-7xl items-end gap-8 px-5 sm:px-8 lg:grid-cols-12"
        >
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

        {/* Scroll-to-rotate indicator & progress bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex flex-col items-center gap-1.5">
          <div
            style={{ opacity: clamp01(1 - progress * 5) }}
            className="flex items-center gap-1.5 font-mono-num text-[10px] uppercase tracking-[0.24em] text-zinc-400"
          >
            <span>Scroll to rotate</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-blue-400" />
          </div>
          <div className="h-[2px] w-28 overflow-hidden rounded-full bg-white/15">
            <div
              style={{ width: `${Math.round(progress * 100)}%` }}
              className="h-full bg-blue-400 transition-[width] duration-75"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

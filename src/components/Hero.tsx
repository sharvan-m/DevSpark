import { useEffect, useRef, useState } from 'react'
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
  const [videoSrc, setVideoSrc] = useState<string>(`${import.meta.env.BASE_URL}hero-globe.mp4`)
  const [countdown, setCountdown] = useState<Countdown | null>(() =>
    getTimeRemaining(EVENT_INFO.targetDateISO)
  )

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getTimeRemaining(EVENT_INFO.targetDateISO))
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  // Preload the full MP4 into an in-memory Blob URL so scroll-seeking never stalls on CDN Range requests
  useEffect(() => {
    const remoteUrl = `${import.meta.env.BASE_URL}hero-globe.mp4`
    const controller = new AbortController()
    let objectUrl: string | null = null

    fetch(remoteUrl, { signal: controller.signal })
      .then((res) => (res.ok ? res.blob() : Promise.reject(new Error('Video fetch failed'))))
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob)
        setVideoSrc(objectUrl)
      })
      .catch(() => {
        // Keep streaming remoteUrl if fetch is aborted or unavailable
      })

    return () => {
      controller.abort()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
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

    const computeScrollProgress = () => {
      const rect = section.getBoundingClientRect()
      // Scrub across the runway before the lower curtain sheet overlaps
      const maxTravel = Math.max(section.offsetHeight - window.innerHeight * 1.15, 1)
      targetProgress = clamp01(-rect.top / maxTravel)
    }

    const syncFrame = () => {
      if (prefersReducedMotion || video.readyState < 2 || video.seeking) return
      const desiredTime = Math.min(smoothedProgress * duration, Math.max(duration - 0.02, 0))
      if (Math.abs(video.currentTime - desiredTime) > 0.016) {
        video.currentTime = desiredTime
      }
    }

    const onLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        duration = video.duration
      }
      computeScrollProgress()
      smoothedProgress = targetProgress
      video.pause()
      video.currentTime = Math.min(smoothedProgress * duration, Math.max(duration - 0.02, 0))
    }

    if (video.readyState >= 1) {
      onLoadedMetadata()
    }
    video.addEventListener('loadedmetadata', onLoadedMetadata)
    video.addEventListener('seeked', syncFrame)

    computeScrollProgress()
    smoothedProgress = targetProgress
    window.addEventListener('scroll', computeScrollProgress, { passive: true })
    window.addEventListener('resize', computeScrollProgress, { passive: true })

    const tick = () => {
      if (prefersReducedMotion) {
        smoothedProgress = targetProgress
      } else {
        smoothedProgress += (targetProgress - smoothedProgress) * 0.18
        if (Math.abs(targetProgress - smoothedProgress) < 0.0005) {
          smoothedProgress = targetProgress
        }
      }

      syncFrame()

      setProgress((prev) => (Math.abs(prev - smoothedProgress) > 0.002 ? smoothedProgress : prev))
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
      video.removeEventListener('seeked', syncFrame)
      window.removeEventListener('scroll', computeScrollProgress)
      window.removeEventListener('resize', computeScrollProgress)
    }
  }, [])

  // Phase 1: Initial hero UI fades cleanly as user starts rotating Earth
  const introOpacity = clamp01(1 - progress / 0.34)
  const titleOpacity = clamp01(1 - (progress - 0.20) / 0.16)

  // Phase 2: Mid-scroll callout floats high in space while Earth rotates unobstructed
  const midCalloutOpacity =
    progress < 0.34
      ? 0
      : progress < 0.50
        ? clamp01((progress - 0.34) / 0.16)
        : clamp01(1 - (progress - 0.78) / 0.18)

  // As the curtain sheet slides up over the globe at the end, subtly scale & soften the globe behind it
  const curtainApproach = clamp01((progress - 0.82) / 0.18)
  const videoScale = 1 + curtainApproach * 0.045
  const videoBrightness = 1 - curtainApproach * 0.35

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative z-0 h-[335vh] bg-black"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-black pt-24 pb-10 sm:pt-28 sm:pb-12">
        {/* Scroll-scrubbed static-until-scroll Earth globe video — stays visible as the next section glides over it */}
        <video
          ref={videoRef}
          src={videoSrc}
          poster={`${import.meta.env.BASE_URL}hero-globe-start.jpg`}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          style={{
            transform: `scale(${videoScale})`,
            filter: `brightness(${videoBrightness})`,
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom will-change-transform"
        />

        {/* Subtle top vignette for navbar/title readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 to-transparent"
        />

        {/* Top of Globe Centerpiece */}
        <div
          style={{ opacity: titleOpacity }}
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

        {/* Mid-scroll unobstructed globe callout — sits high in dark space clear of the globe */}
        <div
          style={{
            opacity: midCalloutOpacity,
            transform: `translateY(${(1 - midCalloutOpacity) * 14}px)`,
          }}
          className="pointer-events-none absolute inset-x-0 top-[15%] z-10 px-5 text-center sm:top-[17%]"
        >
          <p className="font-mono-num text-xs font-medium uppercase tracking-[0.34em] text-blue-300">
            INNOVATE · BUILD · PITCH · IMPACT
          </p>
          <p className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {EVENT_INFO.dates} · {EVENT_INFO.venue}
          </p>

          {countdown && (
            <div className="mt-6 inline-flex items-start justify-center gap-3 sm:gap-5">
              {[
                { label: 'Days', value: String(countdown.days).padStart(2, '0') },
                { label: 'Hours', value: String(countdown.hours).padStart(2, '0') },
                { label: 'Minutes', value: String(countdown.minutes).padStart(2, '0') },
                { label: 'Seconds', value: String(countdown.seconds).padStart(2, '0') },
              ].map((unit, idx) => (
                <div key={unit.label} className="flex items-start gap-3 sm:gap-5">
                  <div className="flex flex-col items-center">
                    <span className="font-mono-num text-3xl font-bold leading-none tracking-[0.12em] text-white sm:text-5xl">
                      {unit.value}
                    </span>
                    <span className="mt-2 font-mono-num text-[9px] font-semibold uppercase tracking-[0.26em] text-zinc-400 sm:text-[10px]">
                      {unit.label}
                    </span>
                  </div>
                  {idx < 3 && (
                    <span
                      aria-hidden="true"
                      className="flex flex-col gap-1.5 pt-2.5 sm:gap-2 sm:pt-3.5"
                    >
                      <span className="h-1 w-1 rounded-full bg-zinc-400/80 sm:h-1.5 sm:w-1.5" />
                      <span className="h-1 w-1 rounded-full bg-zinc-400/80 sm:h-1.5 sm:w-1.5" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Left & Right Details (Phase 1) */}
        <div
          style={{
            opacity: introOpacity,
            pointerEvents: introOpacity > 0.15 ? 'auto' : 'none',
            transform: `translateY(${(1 - introOpacity) * -18}px)`,
          }}
          className="relative z-10 mx-auto mt-auto grid w-full max-w-7xl items-end gap-8 px-5 sm:px-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-l-2 border-blue-400 pl-3.5">
              <div>
                <span className="block font-mono-num text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  Dates
                </span>
                <span className="font-mono-num text-xs font-medium text-zinc-100 sm:text-sm">
                  {EVENT_INFO.dates}
                </span>
              </div>
              <span className="h-6 w-px bg-white/15" aria-hidden="true" />
              <div>
                <span className="block font-mono-num text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  Venue
                </span>
                <span className="font-mono-num text-xs font-medium text-zinc-100 sm:text-sm">
                  {EVENT_INFO.venue}
                </span>
              </div>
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
                  Event Dispatch · {EVENT_INFO.edition}
                </span>
                {countdown && (
                  <span className="font-mono-num text-xs font-medium text-blue-300">
                    {countdown.days}d {String(countdown.hours).padStart(2, '0')}h{' '}
                    {String(countdown.minutes).padStart(2, '0')}m
                  </span>
                )}
              </div>

              <dl className="divide-y divide-white/10 text-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-zinc-400">Hosted By</dt>
                  <dd className="font-medium text-white">Dept. of CSE · KPRIET</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-zinc-400">Technical Chapters</dt>
                  <dd className="font-mono-num text-xs font-medium text-zinc-100 sm:text-sm">
                    IEEE CS · SYP Zonal
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-zinc-400">Scope</dt>
                  <dd className="font-mono-num text-xs font-medium text-zinc-100 sm:text-sm">
                    5 Themes · 2 Arenas
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-zinc-400">Outcomes</dt>
                  <dd className="font-mono-num text-xs font-semibold text-blue-300 sm:text-sm">
                    Prototypes · IP · Funding
                  </dd>
                </div>
              </dl>

              <div className="mt-2 border-t border-white/10 pt-3 font-mono-num text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                Innovate · Build · Pitch · Impact
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

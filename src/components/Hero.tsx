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
  const titleWrapRef = useRef<HTMLDivElement | null>(null)
  const midCalloutRef = useRef<HTMLDivElement | null>(null)
  const introWrapRef = useRef<HTMLDivElement | null>(null)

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

  // Preload MP4 into RAM Blob URL (skipped if user enabled Save-Data on slow mobile connections)
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
    if (nav.connection?.saveData) return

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
        // Keep streamed remoteUrl if fetch is aborted or unavailable
      })

    return () => {
      controller.abort()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [])

  // Zero-rerender GPU transform & video-scrubbing loop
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
      const maxTravel = Math.max(section.offsetHeight - window.innerHeight * 1.15, 1)
      targetProgress = clamp01(-rect.top / maxTravel)
    }

    const applyVisuals = (p: number) => {
      const introOpacity = clamp01(1 - p / 0.34)
      const titleOpacity = clamp01(1 - (p - 0.2) / 0.16)
      const midOpacity =
        p < 0.34
          ? 0
          : p < 0.5
            ? clamp01((p - 0.34) / 0.16)
            : clamp01(1 - (p - 0.78) / 0.18)
      const curtainApproach = clamp01((p - 0.82) / 0.18)

      video.style.transform = `scale(${1 + curtainApproach * 0.045})`
      video.style.filter = `brightness(${1 - curtainApproach * 0.35})`

      if (titleWrapRef.current) {
        titleWrapRef.current.style.opacity = String(titleOpacity)
      }
      if (midCalloutRef.current) {
        midCalloutRef.current.style.opacity = String(midOpacity)
        midCalloutRef.current.style.transform = `translate3d(0, ${(1 - midOpacity) * 14}px, 0)`
      }
      if (introWrapRef.current) {
        introWrapRef.current.style.opacity = String(introOpacity)
        introWrapRef.current.style.transform = `translate3d(0, ${(1 - introOpacity) * -18}px, 0)`
        introWrapRef.current.style.pointerEvents = introOpacity > 0.15 ? 'auto' : 'none'
      }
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
      applyVisuals(smoothedProgress)
    }

    if (video.readyState >= 1) {
      onLoadedMetadata()
    }
    video.addEventListener('loadedmetadata', onLoadedMetadata)
    video.addEventListener('seeked', syncFrame)

    computeScrollProgress()
    smoothedProgress = targetProgress
    applyVisuals(smoothedProgress)

    window.addEventListener('scroll', computeScrollProgress, { passive: true })
    window.addEventListener('resize', computeScrollProgress, { passive: true })

    const tick = () => {
      if (prefersReducedMotion) {
        smoothedProgress = targetProgress
      } else {
        smoothedProgress += (targetProgress - smoothedProgress) * 0.18
        if (Math.abs(targetProgress - smoothedProgress) < 0.0004) {
          smoothedProgress = targetProgress
        }
      }

      applyVisuals(smoothedProgress)
      syncFrame()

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

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative z-0 h-[275vh] bg-black sm:h-[335vh]"
    >
      <div className="sticky top-0 flex h-screen supports-[height:100dvh]:h-[100dvh] w-full flex-col justify-between overflow-hidden bg-black pt-20 pb-5 sm:pt-28 sm:pb-12">
        <video
          ref={videoRef}
          src={videoSrc}
          poster={`${import.meta.env.BASE_URL}hero-globe-start.jpg`}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_70%] will-change-transform sm:object-bottom"
        />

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
          ref={titleWrapRef}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 text-center will-change-[opacity] sm:px-8"
        >
          <p className="font-mono-num text-[10px] font-medium uppercase tracking-[0.2em] text-blue-300/90 sm:text-xs sm:tracking-[0.28em]">
            {EVENT_INFO.department} · KPRIET × IEEE
          </p>

          <div className="mt-2.5 flex flex-row items-center justify-center gap-3 sm:mt-4 sm:gap-5">
            <img
              src={`${import.meta.env.BASE_URL}devspark-logo.png`}
              alt="DEVSPARK official logo"
              width={109}
              height={80}
              className="h-10 w-auto object-contain sm:h-20"
            />
            <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-7xl md:text-8xl">
              DEVSPARK <span className="text-blue-400">&rsquo;27</span>
            </h1>
          </div>

          <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-300 sm:mt-2.5 sm:text-sm sm:tracking-[0.24em]">
            {EVENT_INFO.subtitle}
          </p>
        </div>

        {/* Mid-scroll unobstructed globe callout */}
        <div
          ref={midCalloutRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 px-4 text-center will-change-transform sm:top-[17%] sm:px-5"
        >
          <p className="font-mono-num text-[10px] font-medium uppercase tracking-[0.24em] text-blue-300 sm:text-xs sm:tracking-[0.34em]">
            INNOVATE · BUILD · PITCH · IMPACT
          </p>
          <p className="mt-2 font-display text-xl font-bold tracking-tight text-white sm:mt-2.5 sm:text-4xl">
            {EVENT_INFO.dates} · {EVENT_INFO.venue}
          </p>

          {countdown && (
            <div className="mt-4 inline-flex items-start justify-center gap-2.5 sm:mt-6 sm:gap-5">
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

        {/* Bottom Left & Right Details */}
        <div
          ref={introWrapRef}
          className="relative z-10 mx-auto mt-auto grid w-full max-w-7xl items-end gap-4 px-4 will-change-transform sm:gap-8 sm:px-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-l-2 border-blue-400 pl-3 sm:mb-5 sm:gap-x-6 sm:pl-3.5">
              <div>
                <span className="block font-mono-num text-[9px] uppercase tracking-[0.22em] text-zinc-400 sm:text-[10px]">
                  Dates
                </span>
                <span className="font-mono-num text-xs font-medium text-zinc-100 sm:text-sm">
                  {EVENT_INFO.dates}
                </span>
              </div>
              <span className="h-5 w-px bg-white/15 sm:h-6" aria-hidden="true" />
              <div>
                <span className="block font-mono-num text-[9px] uppercase tracking-[0.22em] text-zinc-400 sm:text-[10px]">
                  Venue
                </span>
                <span className="font-mono-num text-xs font-medium text-zinc-100 sm:text-sm">
                  {EVENT_INFO.venue}
                </span>
              </div>
            </div>

            <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl">
              Build something
              <br />
              worth patenting.
            </h2>

            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-zinc-300 sm:mt-4 sm:text-base">
              Two days of national-level engineering, startup pitching, and IPR innovation at
              KPR Institute of Engineering and Technology.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3.5">
              <a
                href={EVENT_INFO.registerUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:flex-initial sm:px-6 sm:py-3"
              >
                Register Now
              </a>
              <a
                href="#tracks"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-white/25 bg-black/50 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:flex-initial sm:px-6 sm:py-3"
              >
                See tracks &amp; fees
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-2xl border border-white/15 bg-black/70 p-4 backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 sm:pb-3.5">
                <span className="font-mono-num text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400 sm:text-[11px]">
                  Event Overview · {EVENT_INFO.edition}
                </span>
                {countdown && (
                  <span className="font-mono-num text-[11px] font-medium text-blue-300 sm:text-xs">
                    {countdown.days}d {String(countdown.hours).padStart(2, '0')}h{' '}
                    {String(countdown.minutes).padStart(2, '0')}m
                  </span>
                )}
              </div>

              <dl className="divide-y divide-white/10 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-4 py-2 sm:py-3">
                  <dt className="text-zinc-400">Hosted By</dt>
                  <dd className="font-medium text-white">Dept. of CSE · KPRIET</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2 sm:py-3">
                  <dt className="text-zinc-400">Technical Chapters</dt>
                  <dd className="font-mono-num font-medium text-zinc-100">
                    IEEE CS · SYP Zonal
                  </dd>
                </div>
                <div className="hidden items-center justify-between gap-4 py-2 sm:flex sm:py-3">
                  <dt className="text-zinc-400">Scope</dt>
                  <dd className="font-mono-num font-medium text-zinc-100">
                    5 Themes · 2 Arenas
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2 sm:py-3">
                  <dt className="text-zinc-400">Outcomes</dt>
                  <dd className="font-mono-num font-semibold text-blue-300">
                    Prototypes · IP · Funding
                  </dd>
                </div>
              </dl>

              <div className="mt-1.5 hidden border-t border-white/10 pt-3 font-mono-num text-[11px] uppercase tracking-[0.22em] text-zinc-400 sm:block">
                Innovate · Build · Pitch · Impact
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

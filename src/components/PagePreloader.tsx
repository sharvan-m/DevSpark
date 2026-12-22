import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EVENT_INFO } from '../data/eventData'

interface PagePreloaderProps {
  onReady: (videoBlobUrl: string | null) => void
}

interface StageState {
  video: boolean
  media: boolean
  fonts: boolean
}

function loadImage(url: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = () => resolve()
    img.src = url
  })
}

async function fetchVideoWithProgress(
  url: string,
  onProgress: (ratio: number) => void,
  signal: AbortSignal
): Promise<string | null> {
  try {
    const res = await fetch(url, { signal })
    if (!res.ok) return null

    const totalHeader = res.headers.get('content-length')
    const total = totalHeader ? parseInt(totalHeader, 10) : 0

    if (!res.body || !total) {
      const blob = await res.blob()
      onProgress(1)
      return URL.createObjectURL(blob)
    }

    const reader = res.body.getReader()
    const chunks: Uint8Array<ArrayBuffer>[] = []
    let received = 0

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (value) {
        chunks.push(new Uint8Array(value))
        received += value.byteLength
        onProgress(Math.min(1, received / total))
      }
    }

    const blob = new Blob(chunks, { type: 'video/mp4' })
    onProgress(1)
    return URL.createObjectURL(blob)
  } catch {
    return null
  }
}

const ORBIT_RADIUS = 88
const ORBIT_CIRCUMFERENCE = 2 * Math.PI * ORBIT_RADIUS

export default function PagePreloader({ onReady }: PagePreloaderProps) {
  const [percent, setPercent] = useState(0)
  const [stages, setStages] = useState<StageState>({
    video: false,
    media: false,
    fonts: false,
  })
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const base = import.meta.env.BASE_URL
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
    const saveData = Boolean(nav.connection?.saveData)

    const startTime = performance.now()
    let targetPercent = 6
    let displayPercent = 0
    let rafId = 0

    const tickProgress = () => {
      displayPercent += (targetPercent - displayPercent) * 0.16
      if (Math.abs(targetPercent - displayPercent) < 0.4) {
        displayPercent = targetPercent
      }
      setPercent(Math.round(displayPercent))
      if (!cancelled) {
        rafId = window.requestAnimationFrame(tickProgress)
      }
    }
    rafId = window.requestAnimationFrame(tickProgress)

    const runPreload = async () => {
      const imagesPromise = Promise.all([
        loadImage(`${base}devspark-logo.png`),
        loadImage(`${base}hero-globe-start.jpg`),
        loadImage(`${base}hero-globe-end.jpg`),
      ]).then(() => {
        if (!cancelled) setStages((s) => ({ ...s, media: true }))
      })

      const fontsPromise = (document.fonts?.ready ?? Promise.resolve())
        .catch(() => undefined)
        .then(() => {
          if (!cancelled) setStages((s) => ({ ...s, fonts: true }))
        })

      let blobUrl: string | null = null
      if (!saveData) {
        blobUrl = await fetchVideoWithProgress(
          `${base}hero-globe.mp4`,
          (ratio) => {
            targetPercent = Math.max(targetPercent, Math.round(10 + ratio * 78))
          },
          controller.signal
        )
      }
      if (!cancelled) setStages((s) => ({ ...s, video: true }))

      await Promise.all([imagesPromise, fontsPromise])
      if (cancelled) return

      onReady(blobUrl)
      targetPercent = 100

      // Brief settle once 100% is reached so the reveal feels deliberate and crisp
      const elapsed = performance.now() - startTime
      const waitMs = Math.max(420, 820 - elapsed)

      window.setTimeout(() => {
        if (cancelled) return
        setVisible(false)
        document.body.style.overflow = prevOverflow
      }, waitMs)
    }

    const safetyTimer = window.setTimeout(() => {
      if (cancelled) return
      targetPercent = 100
      setStages({ video: true, media: true, fonts: true })
      onReady(null)
      setVisible(false)
      document.body.style.overflow = prevOverflow
    }, 8500)

    runPreload()

    return () => {
      cancelled = true
      controller.abort()
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(safetyTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [onReady])

  const dashOffset = ORBIT_CIRCUMFERENCE * (1 - percent / 100)

  const manifestItems = [
    { code: '01', label: 'Orbital Earth Sequence', done: stages.video },
    { code: '02', label: 'Brand & Visual Assets', done: stages.media },
    { code: '03', label: 'Interface Typography', done: stages.fonts },
  ] as const

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading DEVSPARK 27"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.96 }}
          transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden border-b border-white/15 bg-[#020409] p-6 will-change-transform sm:p-10"
        >
          {/* Top Architectural Header Bar */}
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}devspark-logo.png`}
                alt="DEVSPARK logo"
                width={44}
                height={32}
                className="h-8 w-auto object-contain"
              />
              <div>
                <div className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
                  DEVSPARK <span className="text-blue-400">&rsquo;27</span>
                </div>
                <div className="font-mono-num text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  {EVENT_INFO.edition} · National-Level Hackathon
                </div>
              </div>
            </div>

            <div className="text-right font-mono-num text-[10px] uppercase tracking-[0.22em] text-zinc-400 sm:text-xs">
              <div className="text-zinc-200">{EVENT_INFO.dates}</div>
              <div className="mt-0.5">{EVENT_INFO.venue}</div>
            </div>
          </div>

          {/* Centerpiece: Precision SVG Orbital Ring & Event Title */}
          <div className="relative mx-auto flex flex-col items-center justify-center py-6">
            <div className="relative flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56">
              <svg
                viewBox="0 0 200 200"
                className="h-full w-full -rotate-90"
                aria-hidden="true"
              >
                {/* Static faint hairline orbital track */}
                <circle
                  cx="100"
                  cy="100"
                  r={ORBIT_RADIUS}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                {/* Crosshair ticks */}
                <line x1="100" y1="4" x2="100" y2="14" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                <line x1="100" y1="186" x2="100" y2="196" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                <line x1="4" y1="100" x2="14" y2="100" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                <line x1="186" y1="100" x2="196" y2="100" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />

                {/* Active loading progress arc */}
                <circle
                  cx="100"
                  cy="100"
                  r={ORBIT_RADIUS}
                  fill="none"
                  stroke="#60a5fa"
                  strokeWidth="1.75"
                  strokeLinecap="butt"
                  strokeDasharray={ORBIT_CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono-num text-[10px] uppercase tracking-[0.26em] text-zinc-400">
                  {percent < 100 ? 'Loading' : 'Ready'}
                </span>
                <span className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  DEVSPARK
                </span>
                <span className="mt-0.5 font-mono-num text-[10px] tracking-[0.28em] text-blue-400">
                  INNOVATE · BUILD
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Split: Real-Time Asset Manifest (Left) + Monumental Counter (Right) */}
          <div className="grid items-end gap-6 border-t border-white/10 pt-5 sm:grid-cols-[1fr_auto]">
            <ul className="space-y-2 font-mono-num text-[11px] sm:text-xs">
              {manifestItems.map((item) => (
                <li key={item.code} className="flex items-center gap-3">
                  <span className="text-zinc-500">{item.code}</span>
                  <span className={item.done ? 'text-zinc-200' : 'text-zinc-400'}>
                    {item.label}
                  </span>
                  <span className="h-px max-w-[80px] flex-1 bg-white/10" aria-hidden="true" />
                  <span
                    className={
                      item.done
                        ? 'text-[10px] font-semibold uppercase tracking-widest text-blue-400'
                        : 'text-[10px] uppercase tracking-widest text-zinc-500'
                    }
                  >
                    {item.done ? 'Ready' : 'Sync'}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-baseline justify-end gap-1 font-display leading-none">
              <span className="font-mono-num text-5xl font-bold tracking-[-0.04em] text-white sm:text-7xl">
                {String(percent).padStart(2, '0')}
              </span>
              <span className="font-mono-num text-lg font-medium text-blue-400 sm:text-2xl">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

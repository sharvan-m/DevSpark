import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EVENT_INFO } from '../data/eventData'

interface PagePreloaderProps {
  onReady: (videoBlobUrl: string | null) => void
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

export default function PagePreloader({ onReady }: PagePreloaderProps) {
  const [percent, setPercent] = useState(0)
  const [status, setStatus] = useState('Loading assets')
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
    let targetPercent = 8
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
      // 1. Preload logo + poster frames + fonts in parallel with the 4.15MB globe video
      const staticAssetsPromise = Promise.all([
        loadImage(`${base}devspark-logo.png`),
        loadImage(`${base}hero-globe-start.jpg`),
        loadImage(`${base}hero-globe-end.jpg`),
        document.fonts?.ready?.catch(() => undefined) ?? Promise.resolve(),
      ])

      let blobUrl: string | null = null
      if (!saveData) {
        setStatus('Preparing globe')
        blobUrl = await fetchVideoWithProgress(
          `${base}hero-globe.mp4`,
          (ratio) => {
            targetPercent = Math.max(targetPercent, Math.round(12 + ratio * 76))
          },
          controller.signal
        )
      }

      if (cancelled) return
      setStatus('Syncing interface')
      targetPercent = Math.max(targetPercent, 92)

      await staticAssetsPromise
      if (cancelled) return

      // Hand the preloaded Blob URL to Hero so it starts decoding frame 0 immediately
      onReady(blobUrl)
      targetPercent = 100
      setStatus('Ready')

      // Guarantee a brief minimum reveal (~500ms) so fast cached loads never flicker
      const elapsed = performance.now() - startTime
      const waitMs = Math.max(320, 580 - elapsed)

      window.setTimeout(() => {
        if (cancelled) return
        setVisible(false)
        document.body.style.overflow = prevOverflow
      }, waitMs)
    }

    // Safety ceiling so slow/blocked networks never trap the user
    const safetyTimer = window.setTimeout(() => {
      if (cancelled) return
      targetPercent = 100
      setStatus('Ready')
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

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading DEVSPARK 27"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.015 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black px-6"
        >
          {/* Subtle lower-horizon cobalt arc echoing the Earth hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_70%_100%_at_50%_100%,rgba(37,99,235,0.22),transparent)]"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-xs flex-col items-center text-center"
          >
            <img
              src={`${import.meta.env.BASE_URL}devspark-logo.png`}
              alt="DEVSPARK logo"
              width={64}
              height={47}
              className="h-12 w-auto object-contain"
            />

            <p className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
              DEVSPARK <span className="text-blue-400">&rsquo;27</span>
            </p>
            <p className="mt-1 font-mono-num text-[10px] uppercase tracking-[0.26em] text-zinc-400">
              {EVENT_INFO.subtitle} · KPRIET
            </p>

            {/* Hairline GPU scaleX progress bar */}
            <div className="mt-7 h-[2px] w-full overflow-hidden rounded-full bg-white/15">
              <div
                style={{
                  transform: `scaleX(${Math.max(0.02, percent / 100)})`,
                  transformOrigin: 'left',
                }}
                className="h-full w-full bg-gradient-to-r from-blue-500 to-sky-300 transition-transform duration-100 ease-out will-change-transform"
              />
            </div>

            <div className="mt-2.5 flex w-full items-center justify-between font-mono-num text-[11px] text-zinc-400">
              <span>{status}</span>
              <span className="text-zinc-200">{String(percent).padStart(2, '0')}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

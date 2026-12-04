import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { ArrowUpRight, Copy, Check } from 'lucide-react'
import { EVENT_INFO } from '../data/eventData'

export default function RegistrationHub() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_INFO.registerUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section id="register" className="border-t border-white/10 bg-black py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="surface-card rounded-2xl p-7 sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
                Registration
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Reserve your team&rsquo;s spot.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">
                Complete the official registration form for DevSpark&rsquo;27, PitchSpark&rsquo;27,
                or the ₹900/- Combo Pass.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={EVENT_INFO.registerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  Open Registration Form
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-medium text-zinc-200 transition-colors hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Form Link
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center rounded-xl border border-white/10 bg-zinc-950 p-4 text-center">
              <div className="rounded-lg bg-white p-2.5">
                <QRCodeSVG
                  value={EVENT_INFO.registerUrl}
                  size={124}
                  bgColor="#ffffff"
                  fgColor="#000000"
                  level="M"
                />
              </div>
              <p className="mt-2.5 font-mono-num text-[11px] uppercase tracking-widest text-zinc-400">
                Scan to Register
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

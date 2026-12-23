import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { ArrowUpRight, Copy, Check, Download } from 'lucide-react'
import { EVENT_INFO } from '../data/eventData'
import Reveal from './Reveal'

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
    <section id="register" className="section-opt scroll-mt-20 border-t border-white/10 bg-[#03060f] py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
        <div className="ds-panel overflow-hidden">
          <div className="grid items-stretch md:grid-cols-[1fr_280px]">
            {/* Left Pass Details */}
            <div className="flex flex-col justify-between p-5 sm:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-white/10 pb-3 font-mono-num text-[10px] uppercase tracking-[0.16em] text-zinc-400 sm:gap-4 sm:pb-4 sm:text-[11px] sm:tracking-[0.22em]">
                  <span className="text-blue-400">Official Registration</span>
                  <span>·</span>
                  <span>{EVENT_INFO.edition}</span>
                  <span>·</span>
                  <span>KPRIET, Coimbatore</span>
                </div>

                <h2 className="mt-5 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:mt-6 sm:text-4xl">
                  Reserve your team&rsquo;s spot.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">
                  Complete the official registration form for the DevSpark&rsquo;27 National-Level
                  Hackathon (<span className="font-mono-num text-zinc-200">₹650</span> per participant). Limited on-campus slots available.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={EVENT_INFO.registerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:w-auto"
                >
                  Open Registration Form
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-medium text-zinc-200 transition-colors hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:w-auto"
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

            {/* Right Ticket Stub QR */}
            <div className="flex flex-col items-center justify-center border-t border-dashed border-white/12 bg-[#060608] p-7 text-center md:border-l md:border-t-0">
              <div className="rounded-xl bg-white p-3">
                <QRCodeSVG
                  value={EVENT_INFO.registerUrl}
                  size={140}
                  bgColor="#ffffff"
                  fgColor="#000000"
                  level="H"
                  imageSettings={{
                    src: `${import.meta.env.BASE_URL}devspark-logo.png`,
                    height: 30,
                    width: 40,
                    excavate: true,
                  }}
                />
              </div>
              <p className="mt-3 font-mono-num text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-300">
                Scan to Register
              </p>
              <p className="mt-1 font-mono-num text-[10px] text-zinc-400">
                19–20 FEB 2027
              </p>
              <a
                href={`${import.meta.env.BASE_URL}devspark-register-qr.png`}
                download="devspark-27-register-qr.png"
                className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono-num text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-300 transition-colors hover:border-white/35 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Download className="h-3 w-3" />
                Save QR
              </a>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  )
}

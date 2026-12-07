import { Phone, Globe } from 'lucide-react'
import { COORDINATORS, EVENT_INFO } from '../data/eventData'
import Reveal from './Reveal'

function InstagramIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export default function CoordinatorsFooter() {
  return (
    <footer id="contact" className="section-opt scroll-mt-20 border-t border-white/10 bg-[#04060c] pt-10 pb-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
              Faculty Coordinators
            </h3>
            <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {COORDINATORS.faculty.map((person) => (
                <div key={person.name} className="flex items-center justify-between py-2">
                  <span className="text-sm font-medium text-white">{person.name}</span>
                  <a
                    href={`tel:${person.tel}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-mono-num text-xs text-zinc-300 hover:text-white sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5 text-zinc-400" />
                    {person.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
              Student Coordinators
            </h3>
            <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {COORDINATORS.student.map((person) => (
                <div key={person.name} className="flex items-center justify-between py-2">
                  <span className="text-sm font-medium text-white">{person.name}</span>
                  <a
                    href={`tel:${person.tel}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-mono-num text-xs text-zinc-300 hover:text-white sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5 text-zinc-400" />
                    {person.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
        </Reveal>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-xs text-zinc-400 sm:flex-row sm:text-left">
          <p>
            DEVSPARK &rsquo;27 · {EVENT_INFO.department}, {EVENT_INFO.institution}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={EVENT_INFO.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white"
            >
              <Globe className="h-3.5 w-3.5" />
              {EVENT_INFO.websiteLabel}
            </a>
            <a
              href={EVENT_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              {EVENT_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

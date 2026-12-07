import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PrizePool from './components/PrizePool'
import TracksAndPricing from './components/TracksAndPricing'
import EventFormatsAndJudging from './components/EventFormatsAndJudging'
import ScheduleAndFaq from './components/ScheduleAndFaq'
import RegistrationHub from './components/RegistrationHub'
import CoordinatorsFooter from './components/CoordinatorsFooter'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black text-zinc-100">
      <Navbar />
      <main>
        <Hero />

        {/* Rising Curtain Sheet: glides directly OVER the pinned final Earth globe */}
        <div className="relative z-20 -mt-[24vh] sm:-mt-[42vh]">
          {/* Feathered atmospheric mist bridge so the sheet covers the globe smoothly with zero harsh seam */}
          <div
            aria-hidden="true"
            className="pointer-events-none h-[14vh] bg-gradient-to-b from-transparent via-[#03060f]/75 to-[#03060f] sm:h-[24vh]"
          />

          <div className="relative bg-[#03060f]">
            <PrizePool />
            <TracksAndPricing />
            <EventFormatsAndJudging />
            <ScheduleAndFaq />
            <RegistrationHub />
          </div>
        </div>
      </main>
      <CoordinatorsFooter />
      </div>
    </MotionConfig>
  )
}

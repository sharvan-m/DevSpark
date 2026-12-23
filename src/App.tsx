import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import PagePreloader from './components/PagePreloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PrizePool from './components/PrizePool'
import TracksAndPricing from './components/TracksAndPricing'
import EventFormatsAndJudging from './components/EventFormatsAndJudging'
import ScheduleAndFaq from './components/ScheduleAndFaq'
import RegistrationHub from './components/RegistrationHub'
import CoordinatorsFooter from './components/CoordinatorsFooter'

export default function App() {
  const [preloadedVideoUrl, setPreloadedVideoUrl] = useState<string | null>(null)

  const handlePreloadReady = useCallback((blobUrl: string | null) => {
    if (blobUrl) {
      setPreloadedVideoUrl(blobUrl)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (preloadedVideoUrl) {
        URL.revokeObjectURL(preloadedVideoUrl)
      }
    }
  }, [preloadedVideoUrl])

  return (
    <MotionConfig reducedMotion="user">
      <PagePreloader onReady={handlePreloadReady} />
      <div className="min-h-screen bg-black text-zinc-100">
        <Navbar />
        <main>
          <Hero preloadedVideoSrc={preloadedVideoUrl} />

          {/* Rising Curtain Sheet: glides directly OVER the pinned final Earth globe */}
          <div className="relative z-20 -mt-[24vh] sm:-mt-[34vh]">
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

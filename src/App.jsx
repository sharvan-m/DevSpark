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
    <div className="min-h-screen bg-black text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <PrizePool />
        <TracksAndPricing />
        <EventFormatsAndJudging />
        <ScheduleAndFaq />
        <RegistrationHub />
      </main>
      <CoordinatorsFooter />
    </div>
  )
}

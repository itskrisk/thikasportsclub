import { useState } from 'react'
import './App.css'
import { AerialShowcase } from './components/AerialShowcase'
import { ChampionshipBanner } from './components/ChampionshipBanner'
import { Footer } from './components/Footer'
import { FoundationSection } from './components/FoundationSection'
import { GolfSection } from './components/GolfSection'
import { Hero } from './components/Hero'
import { HistorySection } from './components/HistorySection'
import { LocationSection } from './components/LocationSection'
import { MemberLoginModal } from './components/MemberLoginModal'
import { Navbar } from './components/Navbar'
import { QuoteBanner } from './components/QuoteBanner'
import { TennisHealthSection } from './components/TennisHealthSection'
import { WelcomeSection } from './components/WelcomeSection'

function App() {
  const [loginOpen, setLoginOpen] = useState(false)

  return (
    <>
      <Navbar onOpenLogin={() => setLoginOpen(true)} />
      <main>
        <Hero />
        <WelcomeSection />
        <GolfSection />
        <FoundationSection />
        <ChampionshipBanner />
        <TennisHealthSection />
        <AerialShowcase />
        <QuoteBanner
          id="membership"
          eyebrow="A Century of Private Club Life"
          quote="More than a century on, the warmth of the Clubhouse and the timeless calm of the fairways remain a second home to every Member."
          caption="Thika Sports Club, founded in 1922, uniting generations of Members across championship golf, tennis, squash, lawn bowls, and enduring fellowship."
        />
        <HistorySection />
        <LocationSection />
      </main>
      <Footer />
      <MemberLoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
      />
    </>
  )
}

export default App

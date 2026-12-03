import { useEffect, useState } from 'react'
import './App.css'
import { AerialShowcase } from './components/AerialShowcase'
import { ChampionshipBanner } from './components/ChampionshipBanner'
import { CookieBanner } from './components/CookieBanner'
import { Footer } from './components/Footer'
import { FoundationSection } from './components/FoundationSection'
import { GolfSection } from './components/GolfSection'
import { Hero } from './components/Hero'
import { HistorySection } from './components/HistorySection'
import { LocationSection } from './components/LocationSection'
import { MemberLoginModal } from './components/MemberLoginModal'
import { Navbar } from './components/Navbar'
import { PageLoader } from './components/PageLoader'
import { QuoteBanner } from './components/QuoteBanner'
import { TennisHealthSection } from './components/TennisHealthSection'
import { WelcomeSection } from './components/WelcomeSection'

function App() {
  const [loginOpen, setLoginOpen] = useState(false)
  const [manageCookiesOpen, setManageCookiesOpen] = useState(false)

  useEffect(() => {
    const targets = document.querySelectorAll('.split__inner, .banner__inner')
    if (!targets.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -40px 0px' },
    )

    for (const el of targets) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageLoader />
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
      <Footer onManageCookies={() => setManageCookiesOpen(true)} />
      <CookieBanner
        forceOpen={manageCookiesOpen}
        onCloseManage={() => setManageCookiesOpen(false)}
      />
      <MemberLoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
      />
    </>
  )
}

export default App

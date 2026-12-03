import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import { AerialShowcase } from './components/AerialShowcase'
import { ChampionshipBanner } from './components/ChampionshipBanner'
import { ClubhousePage } from './components/ClubhousePage'
import { CookieBanner } from './components/CookieBanner'
import { Footer } from './components/Footer'
import { FoundationSection } from './components/FoundationSection'
import { GolfPage } from './components/GolfPage'
import { GolfSection } from './components/GolfSection'
import { Hero } from './components/Hero'
import { HistorySection } from './components/HistorySection'
import {
  COOKIE_SECTIONS,
  DISCLAIMER_SECTIONS,
  LegalPage,
  PRIVACY_SECTIONS,
} from './components/LegalPage'
import { LocationSection } from './components/LocationSection'
import { MemberLoginModal } from './components/MemberLoginModal'
import { Navbar } from './components/Navbar'
import { NotFoundPage } from './components/NotFoundPage'
import { PageLoader } from './components/PageLoader'
import { QuoteBanner } from './components/QuoteBanner'
import { TennisHealthPage } from './components/TennisHealthPage'
import { TennisHealthSection } from './components/TennisHealthSection'
import { TimelinePage } from './components/TimelinePage'
import { WelcomeSection } from './components/WelcomeSection'
import { ROUTE_META, ROUTES } from './routes'

function HomePage() {
  return (
    <>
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
    </>
  )
}

function App() {
  const { pathname, hash } = useLocation()
  const [loginOpen, setLoginOpen] = useState(false)
  const [manageCookiesOpen, setManageCookiesOpen] = useState(false)

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? ROUTE_META[ROUTES.home]
    const canonicalUrl = `https://thikasportsclub.co.ke${pathname === '/' ? '/' : pathname}`
    document.title = meta.title

    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', meta.description)

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', canonicalUrl)

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl)

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', meta.title)

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) ogDesc.setAttribute('content', meta.description)
  }, [pathname])

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1)
      const timer = window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
      return () => window.cancelAnimationFrame(timer)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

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
  }, [pathname])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {pathname === ROUTES.home && <PageLoader />}
      <Navbar onOpenLogin={() => setLoginOpen(true)} />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.clubhouse} element={<ClubhousePage />} />
          <Route path={ROUTES.golf} element={<GolfPage />} />
          <Route path={ROUTES.tennisHealth} element={<TennisHealthPage />} />
          <Route path={ROUTES.timeline} element={<TimelinePage />} />
          <Route
            path={ROUTES.privacyPolicy}
            element={
              <LegalPage
                eyebrow="Club Governance"
                title="Privacy Policy"
                updated="December 2026"
                sections={PRIVACY_SECTIONS}
              />
            }
          />
          <Route
            path={ROUTES.cookieNotice}
            element={
              <LegalPage
                eyebrow="Club Governance"
                title="Cookie Notice"
                updated="December 2026"
                sections={COOKIE_SECTIONS}
                onManageCookies={() => setManageCookiesOpen(true)}
              />
            }
          />
          <Route
            path={ROUTES.disclaimer}
            element={
              <LegalPage
                eyebrow="Club Governance"
                title="Disclaimer"
                updated="December 2026"
                sections={DISCLAIMER_SECTIONS}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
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

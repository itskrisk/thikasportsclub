import { useEffect, useState } from 'react'
import {
  isGlobalPrivacyControlEnabled,
  persistConsent,
  readStoredConsent,
  type CookieConsentState,
} from '../utils/cookieConsent'

interface CookieBannerProps {
  forceOpen: boolean
  onCloseManage: () => void
}

export function CookieBanner({ forceOpen, onCloseManage }: CookieBannerProps) {
  const [stored, setStored] = useState<CookieConsentState | null>(() =>
    readStoredConsent(),
  )
  const [showPreferences, setShowPreferences] = useState(false)
  const gpcActive = isGlobalPrivacyControlEnabled()
  const [preferences, setPreferences] = useState(
    stored?.preferences ?? false,
  )
  const [analytics, setAnalytics] = useState(
    stored?.analytics ?? false,
  )
  const [marketing, setMarketing] = useState(
    stored?.marketing ?? false,
  )

  const isVisible = !stored || forceOpen
  const prefsExpanded = showPreferences || forceOpen

  useEffect(() => {
    if (!forceOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowPreferences(false)
        onCloseManage()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [forceOpen, onCloseManage])

  if (!isVisible) return null

  const saveAndClose = (
    nextPreferences: boolean,
    nextAnalytics: boolean,
    nextMarketing: boolean,
  ) => {
    const saved = persistConsent({
      preferences: nextPreferences,
      analytics: nextAnalytics,
      marketing: nextMarketing,
    })
    setStored(saved)
    setPreferences(saved.preferences)
    setAnalytics(saved.analytics)
    setMarketing(saved.marketing)
    setShowPreferences(false)
    onCloseManage()
  }

  return (
    <aside
      className="cookie-banner"
      role="dialog"
      aria-modal={forceOpen ? 'true' : undefined}
      aria-label="Cookie preferences"
    >
      <div className="cookie-banner__inner">
        <div className="cookie-banner__header">
          <div>
            <p className="cookie-banner__eyebrow">Privacy &amp; Cookies</p>
            <p className="cookie-banner__text">
              Thika Sports Club uses strictly necessary cookies for site
              security and navigation. Non-essential cookies remain disabled
              until you grant consent, and you may update or withdraw your
              choices at any time via Manage Cookies.
            </p>
            {gpcActive && (
              <p className="cookie-banner__gpc">
                Global Privacy Control signal detected. Non-essential tracking
                is defaulted to off.
              </p>
            )}
          </div>

          {forceOpen && (
            <button
              type="button"
              className="cookie-banner__close"
              onClick={() => {
                setShowPreferences(false)
                onCloseManage()
              }}
              aria-label="Close cookie preferences"
            >
              &times;
            </button>
          )}
        </div>

        {prefsExpanded && (
          <div className="cookie-banner__prefs">
            <label className="cookie-banner__option cookie-banner__option--locked">
              <input type="checkbox" checked disabled />
              <span>
                <strong>Essential (Always Active)</strong>
                Required for security, session integrity, and storing your
                consent record (180 days).
              </span>
            </label>

            <label className="cookie-banner__option">
              <input
                type="checkbox"
                checked={preferences}
                onChange={(e) => setPreferences(e.target.checked)}
              />
              <span>
                <strong>Preferences</strong>
                Remembers display and experience settings across visits.
              </span>
            </label>

            <label className="cookie-banner__option">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
              <span>
                <strong>Analytics</strong>
                Helps us measure site performance and understand how visitors
                explore the Club.
              </span>
            </label>

            <label className="cookie-banner__option">
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
              />
              <span>
                <strong>Marketing</strong>
                Used only for tournament and club campaign attribution when
                explicitly enabled.
              </span>
            </label>
          </div>
        )}

        <div className="cookie-banner__actions">
          {prefsExpanded ? (
            <>
              <button
                type="button"
                className="cookie-banner__btn cookie-banner__btn--primary"
                onClick={() => saveAndClose(preferences, analytics, marketing)}
              >
                Save Preferences
              </button>
              <button
                type="button"
                className="cookie-banner__btn cookie-banner__btn--secondary"
                onClick={() => saveAndClose(false, false, false)}
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                className="cookie-banner__btn cookie-banner__btn--secondary"
                onClick={() => saveAndClose(true, true, true)}
              >
                Accept All
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="cookie-banner__btn cookie-banner__btn--primary"
                onClick={() => saveAndClose(true, true, true)}
              >
                Accept All
              </button>
              <button
                type="button"
                className="cookie-banner__btn cookie-banner__btn--secondary"
                onClick={() => saveAndClose(false, false, false)}
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                className="cookie-banner__link"
                onClick={() => setShowPreferences(true)}
              >
                Manage Preferences
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  )
}

import { useState } from 'react'

export interface CookiePreferences {
  essential: true
  analytics: boolean
  preferences: boolean
  updatedAt: string
  version: number
}

const STORAGE_KEY = 'tsp_cookie_consent_v1'
const COOKIE_NAME = 'tsp_consent'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180 // 180 days

function readStoredConsent(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>
    if (
      typeof parsed.analytics === 'boolean' &&
      typeof parsed.preferences === 'boolean' &&
      parsed.version === 1
    ) {
      return {
        essential: true,
        analytics: parsed.analytics,
        preferences: parsed.preferences,
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
        version: 1,
      }
    }
    return null
  } catch {
    return null
  }
}

function persistConsent(prefs: CookiePreferences) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
  } catch {
    // Ignore storage quota or privacy-mode errors
  }

  const encoded = encodeURIComponent(
    JSON.stringify({
      essential: prefs.essential,
      analytics: prefs.analytics,
      preferences: prefs.preferences,
      v: prefs.version,
    }),
  )
  document.cookie = `${COOKIE_NAME}=${encoded}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax`
}

interface CookieBannerProps {
  forceOpen: boolean
  onCloseManage: () => void
}

export function CookieBanner({ forceOpen, onCloseManage }: CookieBannerProps) {
  const [stored, setStored] = useState<CookiePreferences | null>(() =>
    readStoredConsent(),
  )
  const [showPreferences, setShowPreferences] = useState(false)
  const [analytics, setAnalytics] = useState(stored?.analytics ?? false)
  const [preferences, setPreferences] = useState(stored?.preferences ?? false)

  const isVisible = !stored || forceOpen
  if (!isVisible) return null

  const prefsExpanded = showPreferences || forceOpen

  const saveAndClose = (nextAnalytics: boolean, nextPreferences: boolean) => {
    const next: CookiePreferences = {
      essential: true,
      analytics: nextAnalytics,
      preferences: nextPreferences,
      updatedAt: new Date().toISOString(),
      version: 1,
    }
    persistConsent(next)
    setStored(next)
    setShowPreferences(false)
    onCloseManage()
  }

  return (
    <aside
      className="cookie-banner"
      role="dialog"
      aria-label="Cookie preferences"
    >
      <div className="cookie-banner__inner">
        <div className="cookie-banner__copy">
          <p className="cookie-banner__eyebrow">Privacy &amp; Cookies</p>
          <p className="cookie-banner__text">
            Thika Sports Club uses essential cookies to ensure reliable site
            performance and, with your consent, optional analytics and
            preference cookies to refine your visit.
          </p>
        </div>

        {prefsExpanded && (
          <div className="cookie-banner__prefs">
            <label className="cookie-banner__option cookie-banner__option--locked">
              <input type="checkbox" checked disabled />
              <span>
                <strong>Essential</strong> Required for navigation and security
              </span>
            </label>

            <label className="cookie-banner__option">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
              <span>
                <strong>Analytics</strong> Helps us understand how visitors
                explore the Club
              </span>
            </label>

            <label className="cookie-banner__option">
              <input
                type="checkbox"
                checked={preferences}
                onChange={(e) => setPreferences(e.target.checked)}
              />
              <span>
                <strong>Preferences</strong> Remembers your site settings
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
                onClick={() => saveAndClose(analytics, preferences)}
              >
                Save Preferences
              </button>
              <button
                type="button"
                className="cookie-banner__btn cookie-banner__btn--secondary"
                onClick={() => saveAndClose(true, true)}
              >
                Accept All
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="cookie-banner__btn cookie-banner__btn--primary"
                onClick={() => saveAndClose(true, true)}
              >
                Accept All
              </button>
              <button
                type="button"
                className="cookie-banner__btn cookie-banner__btn--secondary"
                onClick={() => saveAndClose(false, false)}
              >
                Essential Only
              </button>
              <button
                type="button"
                className="cookie-banner__link"
                onClick={() => setShowPreferences(true)}
              >
                Preferences
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  )
}

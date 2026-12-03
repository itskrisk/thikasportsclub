export type ConsentCategory = 'essential' | 'preferences' | 'analytics' | 'marketing'

export interface CookieConsentState {
  essential: true
  preferences: boolean
  analytics: boolean
  marketing: boolean
  version: number
  consentId: string
  updatedAt: string
}

export const CONSENT_VERSION = 1
const STORAGE_KEY = 'tsp_cookie_consent_v1'
const COOKIE_NAME = 'tsp_consent'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180 // 180 days
export const CONSENT_EVENT = 'tsp:cookie-consent-changed'

const NON_ESSENTIAL_COOKIES: Record<Exclude<ConsentCategory, 'essential'>, string[]> = {
  preferences: ['tsp_prefs', 'tsp_locale'],
  analytics: ['_ga', '_gid', '_gat', '_ga_'],
  marketing: ['_fbp', '_fbc', '_gcl_au'],
}

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
  interface Navigator {
    globalPrivacyControl?: boolean
  }
}

function generateConsentId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `tsp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

function pushConsentMode(
  eventType: 'default' | 'update',
  state: Pick<CookieConsentState, 'preferences' | 'analytics' | 'marketing'>,
) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push([
    'consent',
    eventType,
    {
      security_storage: 'granted',
      functionality_storage: state.preferences ? 'granted' : 'denied',
      personalization_storage: state.preferences ? 'granted' : 'denied',
      analytics_storage: state.analytics ? 'granted' : 'denied',
      ad_storage: state.marketing ? 'granted' : 'denied',
      ad_user_data: state.marketing ? 'granted' : 'denied',
      ad_personalization: state.marketing ? 'granted' : 'denied',
    },
  ])
}

function expireCookie(name: string) {
  const host = window.location.hostname
  const domains = [host, `.${host}`]
  const paths = ['/', window.location.pathname]

  for (const path of paths) {
    document.cookie = `${name}=; Max-Age=0; Path=${path}; SameSite=Lax`
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=${path}; Domain=${domain}; SameSite=Lax`
    }
  }
}

function purgeRevokedCookies(state: CookieConsentState) {
  if (typeof document === 'undefined') return
  const activeNames = document.cookie
    .split(';')
    .map((c) => c.trim().split('=')[0])
    .filter(Boolean)

  for (const category of ['preferences', 'analytics', 'marketing'] as const) {
    if (state[category]) continue
    for (const pattern of NON_ESSENTIAL_COOKIES[category]) {
      for (const cookieName of activeNames) {
        if (cookieName === pattern || cookieName.startsWith(pattern)) {
          expireCookie(cookieName)
        }
      }
    }
  }
}

export function isGlobalPrivacyControlEnabled(): boolean {
  return (
    typeof navigator !== 'undefined' && navigator.globalPrivacyControl === true
  )
}

export function readStoredConsent(): CookieConsentState | null {
  if (typeof window === 'undefined') return null

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>
    if (
      parsed.version === CONSENT_VERSION &&
      typeof parsed.preferences === 'boolean' &&
      typeof parsed.analytics === 'boolean' &&
      typeof parsed.marketing === 'boolean'
    ) {
      return {
        essential: true,
        preferences: parsed.preferences,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        version: CONSENT_VERSION,
        consentId: parsed.consentId ?? generateConsentId(),
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      }
    }
    return null
  } catch {
    return null
  }
}

export function initializeConsentMode() {
  const stored = readStoredConsent()
  if (stored) {
    pushConsentMode('default', stored)
    purgeRevokedCookies(stored)
  } else {
    pushConsentMode('default', {
      preferences: false,
      analytics: false,
      marketing: false,
    })
  }
}

export function persistConsent(
  next: Pick<CookieConsentState, 'preferences' | 'analytics' | 'marketing'>,
): CookieConsentState {
  const state: CookieConsentState = {
    essential: true,
    preferences: next.preferences,
    analytics: next.analytics,
    marketing: next.marketing,
    version: CONSENT_VERSION,
    consentId: generateConsentId(),
    updatedAt: new Date().toISOString(),
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota or private-mode restrictions
  }

  const isHttps =
    typeof window !== 'undefined' && window.location.protocol === 'https:'
  const secureFlag = isHttps ? '; Secure' : ''
  const encoded = encodeURIComponent(
    JSON.stringify({
      e: 1,
      p: state.preferences ? 1 : 0,
      a: state.analytics ? 1 : 0,
      m: state.marketing ? 1 : 0,
      v: state.version,
      id: state.consentId,
    }),
  )

  document.cookie = `${COOKIE_NAME}=${encoded}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax${secureFlag}`

  pushConsentMode('update', state)
  purgeRevokedCookies(state)

  window.dispatchEvent(
    new CustomEvent<CookieConsentState>(CONSENT_EVENT, { detail: state }),
  )

  return state
}

export function hasConsent(category: ConsentCategory): boolean {
  if (category === 'essential') return true
  const stored = readStoredConsent()
  return stored ? stored[category] : false
}

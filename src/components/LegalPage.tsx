interface LegalSection {
  heading: string
  paragraphs: string[]
}

interface LegalPageProps {
  eyebrow: string
  title: string
  updated: string
  sections: LegalSection[]
  onManageCookies?: () => void
}

export function LegalPage({
  eyebrow,
  title,
  updated,
  sections,
  onManageCookies,
}: LegalPageProps) {
  return (
    <article className="legal">
      <header className="legal__hero">
        <div className="banner__texture" aria-hidden="true" />
        <div className="legal__hero-inner">
          <p className="legal__eyebrow">{eyebrow}</p>
          <h1 className="legal__title">{title}</h1>
          <p className="legal__updated">Last updated: {updated}</p>
        </div>
      </header>

      <div className="legal__body">
        <div className="legal__container">
          {sections.map((section) => (
            <section key={section.heading} className="legal__section">
              <h2 className="legal__heading">{section.heading}</h2>
              {section.paragraphs.map((text, index) => (
                <p key={index} className="legal__text">
                  {text}
                </p>
              ))}
            </section>
          ))}

          {onManageCookies && (
            <div className="legal__actions">
              <button
                type="button"
                className="split__cta"
                onClick={onManageCookies}
              >
                Manage Cookie Preferences
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: '1. Overview',
    paragraphs: [
      'Thika Sports Club respects the privacy of our Members, guests, and website visitors. This Privacy Policy explains how personal information is handled when you browse our website or contact the Club.',
    ],
  },
  {
    heading: '2. Information We Collect',
    paragraphs: [
      'We only collect personal details that you voluntarily provide when contacting the Club, submitting membership enquiries, or signing into Member services. Essential technical data required to deliver the website securely is processed automatically.',
    ],
  },
  {
    heading: '3. Data Protection & Retention',
    paragraphs: [
      'Personal information is processed in accordance with applicable Kenyan data protection standards, including the Data Protection Act, 2019. We retain records only for as long as necessary to fulfil Club governance, hospitality, and statutory obligations.',
    ],
  },
  {
    heading: '4. Your Rights & Contact',
    paragraphs: [
      'You may request access to, correction of, or deletion of personal information held by Thika Sports Club at any time by writing to info@thikasportsclub.co.ke or contacting the Club Secretariat at Moi Drive, P.O. Box 255, 01000 Thika.',
    ],
  },
]

export const COOKIE_SECTIONS: LegalSection[] = [
  {
    heading: '1. How We Use Cookies',
    paragraphs: [
      'Cookies are small text files stored on your device to keep our website secure, remember your consent choices, and, where you opt in, help us understand how visitors explore the Club.',
    ],
  },
  {
    heading: '2. Cookie Categories',
    paragraphs: [
      'Essential cookies are always active to preserve site security and store your consent record (tsp_consent) for 180 days. Preferences, Analytics, and Marketing cookies remain disabled by default until you grant explicit consent.',
    ],
  },
  {
    heading: '3. Managing or Withdrawing Consent',
    paragraphs: [
      'You may update or withdraw your non-essential cookie preferences at any time using the button below or the Manage Cookies link in the footer. Any previously set non-essential cookies are automatically expired upon withdrawal.',
    ],
  },
]

export const DISCLAIMER_SECTIONS: LegalSection[] = [
  {
    heading: '1. General Information',
    paragraphs: [
      'The content on this website is provided by Thika Sports Club for general informational purposes regarding Club facilities, heritage, golf, tennis, wellness, and membership.',
    ],
  },
  {
    heading: '2. Accuracy & Availability',
    paragraphs: [
      'While we endeavour to keep tournament schedules, facility details, and Club notices accurate and current, course conditions, opening hours, and event dates remain subject to change without prior notice.',
    ],
  },
  {
    heading: '3. External Links & Liability',
    paragraphs: [
      'Links to external services, including embedded maps and social platforms, are provided for convenience. Thika Sports Club accepts no responsibility for the content or privacy practices of third-party websites.',
    ],
  },
]
